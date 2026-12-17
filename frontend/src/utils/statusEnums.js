/**
 * Session Fallback & Audit Status Enums (SSOT)
 * Runbook: rb-sample-003 / Incident: INC-2026-BOOT01
 */

export const FallbackReason = Object.freeze({
  SESSION_SYNC_DELAY: 'SESSION_SYNC_DELAY',
  SESSION_NOT_FOUND: 'SESSION_NOT_FOUND',
  TOKEN_ROLE_EMPTY: 'TOKEN_ROLE_EMPTY',
  TOKEN_ROLE_INVALID: 'TOKEN_ROLE_INVALID'
});

export const AuditStatus = Object.freeze({
  ALLOWED: 'ALLOWED',
  BLOCKED: 'BLOCKED',
  SUSPICIOUS: 'SUSPICIOUS',
  ANOMALOUS: 'ANOMALOUS'
});

export const ReconcileStatus = Object.freeze({
  PENDING_REVIEW: 'PENDING_REVIEW',
  IN_PROGRESS: 'IN_PROGRESS',
  MANUALLY_RESOLVED: 'MANUALLY_RESOLVED',
  RECONCILED: 'RECONCILED',
  FAILED: 'FAILED'
});

export const ReconcileMode = Object.freeze({
  MANUAL: 'MANUAL',
  OPS_OPERATOR: 'OPS_OPERATOR'
});

export const NotificationScope = Object.freeze({
  ADMIN_ONLY: 'ADMIN_ONLY'
});

export const HotfixMeta = Object.freeze({
  INCIDENT_ID: 'INC-2026-BOOT01',
  RUNBOOK_ID: 'rb-sample-003',
  BRANCH_NAME: 'hotfix/INC-2026-BOOT01-jwt-nullsafe',
  PR_NUMBER: 108,
  PR_TITLE: 'fix(session): safe role handling and direct DB fallback on session sync delay',
  CACHE_STRATEGY: 'NO_CACHE_DIRECT_DB'
});

export const ExportEligibility = Object.freeze({
  EXPORTABLE_STATUSES: ['BLOCKED', 'SUSPICIOUS']
});

export const AUDIT_STATUS_OPTIONS = Object.freeze([
  { label: '전체 상태 (All)', value: '' },
  { label: '정상 승인 (Allowed)', value: AuditStatus.ALLOWED },
  { label: '접근 차단 (Blocked)', value: AuditStatus.BLOCKED },
  { label: '이상 징후 (Suspicious)', value: AuditStatus.SUSPICIOUS },
  { label: '비정상 접근 (Anomalous)', value: AuditStatus.ANOMALOUS }
]);

export const RECONCILE_STATUS_OPTIONS = Object.freeze([
  { label: '전체 (All)', value: '' },
  { label: '검토 대기 (Pending Review)', value: ReconcileStatus.PENDING_REVIEW },
  { label: '처리 중 (In Progress)', value: ReconcileStatus.IN_PROGRESS },
  { label: '수동 복구 완료 (Manually Resolved)', value: ReconcileStatus.MANUALLY_RESOLVED },
  { label: '동기화 완료 (Reconciled)', value: ReconcileStatus.RECONCILED }
]);

export const HOTFIX_CHECKLIST_DEFINITIONS = Object.freeze([
  {
    id: 'SAFE_ROLE_HANDLING',
    title: '토큰 역할 정보 Null-Safe 처리',
    description: '토큰 역할 코드가 null, 빈 문자열, 비표준 형식일 때도 예외 없이 안전 파싱 및 Fallback 유도',
    required: true
  },
  {
    id: 'DIRECT_DB_FALLBACK',
    title: '중앙 통합 DB 실시간 직접 조회 (No-Cache)',
    description: '세션 동기화 지연 시 중앙 DB 직접 조회, TTL 캐시 미적용 원칙 준수',
    required: true
  },
  {
    id: 'AUDIT_EXPORT_RESTRICTION',
    title: '감사 기록 및 BLOCKED/SUSPICIOUS 내보내기 제한',
    description: 'RBAC 감사 로그 기록 및 차단/이상 징후 대상에 한해서만 외부 내보내기 허용',
    required: true
  },
  {
    id: 'MANUAL_RECONCILE_ADMIN_ALERT',
    title: '운영자 수동 권한 복구 및 관리자 전용 알림',
    description: '운영 담당자의 수동 개입 확인 후 복구 처리 및 알림 수신 대상을 관리자(ADMIN)로 엄격 제한',
    required: true
  },
  {
    id: 'TEST_AND_PR_VALIDATION',
    title: '단위·회귀 테스트 및 PR #108 코드 보완 반영',
    description: 'runbook rb-sample-003 기준 브랜치 hotfix/INC-2026-BOOT01-jwt-nullsafe 검증 완료',
    required: true
  }
]);
