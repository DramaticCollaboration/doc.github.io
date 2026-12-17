# 세션 동기화 지연 대응 및 DB 대체 권한 조회 아키텍처

> **문서 코드**: ARCH-CMS-AUTH-003  
> **관련 런북**: `rb-sample-003` (긴급 세션 동기화 지연 및 인증 장애 복구 런북)  
> **관련 인시던트**: `INC-2026-BOOT01`  
> **대상 브랜치 / PR**: `hotfix/INC-2026-BOOT01-jwt-nullsafe` (PR #108)  
> **최종 승인 상태**: 단위·회귀 테스트 재검증 완료 및 운영 반영 승인  

---

## 1. 개요 및 추진 배경

분산 환경에서 Redis 세션 클러스터 동기화 지연 또는 일시적 통신 단절이 발생할 경우, 인바운드 요청의 세션 정보를 즉시 역직렬화하지 못하거나 JWT 토큰 내부의 역할(Role) 클레임이 누락·손상되어 비정상 401/403 인가 오류가 발생하는 문제가 식별되었습니다 (`INC-2026-BOOT01`).

본 아키텍처는 세션 동기화 지연 시에도 서비스 연속성을 100% 보장하기 위해 중앙 통합 데이터베이스(Central 통합 DB)의 사용자 권한을 즉시 실시간 조회하는 Fallback 파이프라인을 정의합니다.

### 핵심 설계 원칙
1. **역할 정보 안전 처리 (Null-Safe Role Parsing)**: JWT 클레임 또는 토큰 내 역할 코드가 `null`, 빈 공백, 유효하지 않은 포맷인 경우에도 `NullPointerException` 등의 런타임 오류 없이 안전하게 방어하고 Fallback을 수행합니다.
2. **대체 권한 실시간 직접 조회 (Direct Central DB Query)**: 세션 저장소 조회가 불가능하거나 지연될 때, 중앙 통합 DB에서 직접 최신 역할을 조회합니다.
3. **대체 조회 결과 캐시 미사용 (Strict No-Cache Policy)**: 대체 조회 결과는 세션 정합성 왜곡 방지를 위해 TTL 기반 분산/로컬 캐시에 일체 저장하지 않고 매 요청 시 실시간 직접 쿼리합니다.
4. **감사 기록 및 제한적 내보내기 (RBAC Audit Logging & Filtered Export)**: 모든 대체 인가 이벤트는 감사 로그에 기록되며, 외부 파일 내보내기는 오직 차단(`BLOCKED`) 또는 이상 징후(`SUSPICIOUS`)가 탐지된 건에 대해서만 허용됩니다.
5. **수동 권한 복구 및 관리자 전용 알림 (Manual Ops Reconcile & Admin-Only Alert)**: 권한 불일치는 운영 담당자가 관리 콘솔에서 수동으로 확인 및 복구하며, 알림은 일반 사용자가 아닌 관리자(`ADMIN_ONLY`)에게만 발송합니다.

---

## 2. 전체 시스템 아키텍처 워크플로우

### 2.1 인증 및 대체 권한 조회 시퀀스

```mermaid
sequenceDiagram
    autonumber
    actor Client as 클라이언트 (User)
    participant GW as API Gateway / Filter
    participant Controller as SessionAdminController
    participant Service as SessionFallbackService
    participant SessionStore as Redis Session Store (분산)
    participant CentralDB as 중앙 통합 Database
    participant AuditLog as 세션 감사 로그 (RBAC)
    actor Admin as 시스템 관리자 (Admin)

    Client->>GW: API 요청 (JWT / Session Token)
    GW->>Service: resolveUserRoleWithFallback(userId, tokenRole)
    
    rect rgb(240, 248, 255)
        Note over Service: 1단계: 토큰 역할 정보 Null-Safe 검증
        Service->>Service: extractAndValidateRole(tokenRole)
    end

    alt 세션 정상 & 역할 유효
        Service-->>GW: 유효 역할 반환 (정상 인가 처리)
    else 세션 동기화 지연 또는 역할 누락/손상
        Note over Service, SessionStore: 2단계: 세션 지연 감지 -> 중앙 DB 대체 조회
        Service->>CentralDB: selectDirectUserRoleFromCentralDb(userId) (캐시 미사용)
        CentralDB-->>Service: 최신 활성 역할 (roleCode)
        
        Note over Service, AuditLog: 3단계: RBAC 대체 감사 기록
        Service->>AuditLog: insertAuditLog(FALLBACK, status, reason)
        
        opt 이상 징후 또는 접근 차단 발생 (BLOCKED / SUSPICIOUS)
            Service->>Admin: notifyAdminOnly(관리자 전용 경보 발송)
        end

        Service-->>GW: 대체 조회된 최신 역할 반환 (업무 중단 방지)
    end

    GW->>Controller: 권한 검증 완료된 요청 전달
    Controller-->>Client: 서비스 정상 응답
```

---

## 3. 핵심 모듈별 상세 설계 규칙

### 3.1 역할 정보 안전 처리 규칙 (Role Info Safe Handling)
- 토큰 파싱 시 문자열 공백, 특수문자, `null`, 빈 배열 등을 사전 정규화.
- 불일치 시 시스템 다운이나 500 내부 서버 에러를 유발하지 않고, `FallbackReason.TOKEN_ROLE_EMPTY` 또는 `TOKEN_ROLE_INVALID` 사유와 함께 중앙 DB 조회 루틴으로 연계.

### 3.2 대체 조회 캐시 미사용 원칙 (No-Cache Policy)
- 캐시 동기화 지연 상태에서 대체 조회 결과를 다시 캐시에 저장할 경우, 세션 클러스터 간 불일치(Stale Data)가 장기화될 위험이 있습니다.
- 따라서 **대체 권한 조회 결과는 어떠한 TTL 캐시(Redis, Caffeine 등)에도 저장하지 않으며**, 매 요청마다 중앙 DB의 `cms_user_roles` 테이블을 직접 조회하여 정합성을 보장합니다.

### 3.3 감사 로그 내보내기 조건 (Audit Export Policy)
- 일반적인 정상 허용(`ALLOWED`) 트래픽에 대한 대량 내보내기는 시스템 부하 및 PII 노출 방지를 위해 차단됩니다.
- 오직 `status IN ('BLOCKED', 'SUSPICIOUS')` 또는 `is_anomaly = true` 조건에 해당하는 로그만 CSV/JSON 내보내기가 활성화됩니다.

### 3.4 운영 수동 복구 및 관리자 알림 (Reconciliation & Alerting)
- 자동 복구로 인한 연쇄 세션 오염을 방지하기 위해 권한 불일치 건은 운영 담당자가 `SessionReconcileDrawer`를 통해 수동으로 대조 확인 후 복구합니다.
- 복구 완료 및 이상 징후 알림 채널은 보안 규정에 따라 일반 사용자 및 대상자에게 일체 노출되지 않으며, **오직 지정된 관리자(`ADMIN_ONLY`)에게만 발송**됩니다.

---

## 4. 핫픽스 및 런북 반영 절차 (`rb-sample-003`)

| 항목 | 상세 내용 |
| :--- | :--- |
| **인시던트 ID** | `INC-2026-BOOT01` |
| **운영 런북** | `rb-sample-003` |
| **핫픽스 브랜치** | `hotfix/INC-2026-BOOT01-jwt-nullsafe` |
| **풀 리퀘스트** | `PR #108` |
| **보완 요청 사항** | 1. Null-Safe 역할 파서 방어 로직 강화<br>2. 캐시 바이패스(Direct Central DB) 일관성 보장<br>3. 내보내기 대상 필터(BLOCKED/SUSPICIOUS) 강제<br>4. 수동 복구 시 관리자 한정 알림 발송 검증 |
| **테스트 검증** | 단위 테스트 100% 통과, 세션 지연 시나리오 회귀 테스트 완료 |
| **운영 배포 승인** | Sign-off 승인 완료 후 무중단 배포 |

---

## 5. DDL 스키마 참조

```sql
-- 중앙 사용자 역할 테이블 (대체 조회 대상)
CREATE TABLE IF NOT EXISTS cms_user_roles (
    role_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL,
    role_code VARCHAR(32) NOT NULL,
    status VARCHAR(16) NOT NULL DEFAULT 'ACTIVE',
    priority INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_status (user_id, status)
);

-- 세션 대체 조회 및 RBAC 감사 로그 테이블
CREATE TABLE IF NOT EXISTS cms_session_audit_log (
    audit_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL,
    role_code VARCHAR(32) NOT NULL,
    resource_uri VARCHAR(255) NOT NULL,
    action VARCHAR(32) NOT NULL,
    status VARCHAR(32) NOT NULL, -- ALLOWED, BLOCKED, SUSPICIOUS, ANOMALOUS
    fallback_reason VARCHAR(64) NOT NULL,
    is_anomaly BOOLEAN NOT NULL DEFAULT FALSE,
    client_ip VARCHAR(45),
    user_agent VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_status_anomaly (status, is_anomaly),
    INDEX idx_user_created (user_id, created_at)
);

-- 수동 권한 복구 관리 테이블
CREATE TABLE IF NOT EXISTS cms_session_reconcile (
    reconcile_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL,
    previous_role VARCHAR(32),
    resolved_role VARCHAR(32) NOT NULL,
    operator_id VARCHAR(64) NOT NULL,
    reconcile_status VARCHAR(32) NOT NULL, -- PENDING_REVIEW, MANUALLY_RESOLVED
    resolution_notes TEXT,
    notified_admin BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```
