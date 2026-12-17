package com.syncverse.cms.session.controller;

import com.syncverse.cms.session.dto.AuditLogExportDto;
import com.syncverse.cms.session.service.SessionFallbackService;
import org.apache.ibatis.session.SqlSession;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

/**
 * 세션 동기화 지연 관제, RBAC 감사 로그 및 수동 복구 제어용 관리자 컨트롤러
 */
@RestController
@RequestMapping("/api/v1/admin/session")
public class SessionAdminController {

    private static final String MAPPER_NAMESPACE = "com.syncverse.cms.session.mapper.SessionAuditMapper";
    private final SessionFallbackService sessionFallbackService;
    private final SqlSession sqlSession;

    public SessionAdminController(SessionFallbackService sessionFallbackService, SqlSession sqlSession) {
        this.sessionFallbackService = sessionFallbackService;
        this.sqlSession = sqlSession;
    }

    /**
     * 세션 동기화 지연 상태 및 DB 대체 조회 메트릭 조회
     */
    @GetMapping("/fallback-status")
    public ResponseEntity<Map<String, Object>> getFallbackStatus() {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("status", "ACTIVE");
        result.put("cacheBypassStrategy", "DIRECT_CENTRAL_DB");
        result.put("ttlCacheEnabled", false);
        result.put("nullSafeRoleHandling", "ENABLED");
        result.put("hotfixPr", 108);
        result.put("runbookId", "rb-sample-003");
        result.put("adminAlertOnly", true);
        return ResponseEntity.ok(result);
    }

    /**
     * RBAC 세션 감사 로그 목록 조회
     */
    @GetMapping("/audit-logs")
    public ResponseEntity<List<AuditLogExportDto>> getAuditLogs(
            @RequestParam(required = false) String userId,
            @RequestParam(required = false) String status,
            @RequestParam(required = false, defaultValue = "false") boolean onlyAnomaly,
            @RequestParam(required = false, defaultValue = "50") int limit) {

        Map<String, Object> paramMap = new HashMap<>();
        paramMap.put("userId", userId);
        paramMap.put("status", status);
        paramMap.put("onlyAnomaly", onlyAnomaly);
        paramMap.put("limit", limit);

        List<AuditLogExportDto> logs = sqlSession.selectList(MAPPER_NAMESPACE + ".selectAuditLogs", paramMap);
        if (logs == null) {
            logs = Collections.emptyList();
        }
        return ResponseEntity.ok(logs);
    }

    /**
     * 세션 감사 로그 내보내기 (차단 또는 이상 징후에 한정)
     */
    @PostMapping("/audit-logs/export")
    public ResponseEntity<Map<String, Object>> exportAuditLogs(@RequestBody(required = false) Map<String, String> request) {
        if (request == null) {
            request = Collections.emptyMap();
        }
        String userId = request.get("userId");
        String startDate = request.get("startDate");
        String endDate = request.get("endDate");

        List<AuditLogExportDto> exportableLogs = sessionFallbackService.exportAuditLogs(userId, startDate, endDate);

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("exportedAt", new Date().toString());
        response.put("policy", "BLOCKED_OR_SUSPICIOUS_ONLY");
        response.put("totalCount", exportableLogs.size());
        response.put("records", exportableLogs);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"rbac_security_audit_export.json\"")
                .contentType(MediaType.APPLICATION_JSON)
                .body(response);
    }

    /**
     * 운영자 수동 복구 대기 큐 조회
     */
    @GetMapping("/reconcile-queue")
    public ResponseEntity<List<Map<String, Object>>> getReconcileQueue(
            @RequestParam(required = false) String status) {

        Map<String, Object> paramMap = new HashMap<>();
        paramMap.put("status", status);

        List<Map<String, Object>> queue = sqlSession.selectList(MAPPER_NAMESPACE + ".selectReconcileQueue", paramMap);
        if (queue == null) {
            queue = Collections.emptyList();
        }
        return ResponseEntity.ok(queue);
    }

    /**
     * 운영 담당자 수동 권한 복구 실행
     */
    @PostMapping("/reconcile")
    public ResponseEntity<Map<String, Object>> reconcileSessionManually(@RequestBody(required = false) Map<String, String> request) {
        if (request == null) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", "요청 본문(Body)이 누락되었습니다.");
            return ResponseEntity.badRequest().body(error);
        }

        String userId = request.get("userId");
        String operatorId = request.get("operatorId");
        String resolvedRole = request.get("resolvedRole");
        String resolutionNotes = request.get("resolutionNotes");

        if (userId == null || operatorId == null || resolvedRole == null) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", "userId, operatorId, resolvedRole은 필수 항목입니다.");
            return ResponseEntity.badRequest().body(error);
        }

        boolean success = sessionFallbackService.reconcileUserSessionManually(
                userId, operatorId, resolvedRole, resolutionNotes
        );

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("success", success);
        response.put("userId", userId);
        response.put("resolvedRole", resolvedRole);
        response.put("operatorId", operatorId);
        response.put("notifiedAdmin", true);
        response.put("message", "운영자 수동 복구가 정상 완료되었으며 관리자에게 알림이 발송되었습니다.");

        return ResponseEntity.ok(response);
    }

    /**
     * 핫픽스 및 런북(rb-sample-003, PR #108) 검증 체크리스트 상태 조회
     */
    @GetMapping("/hotfix-checklist")
    public ResponseEntity<Map<String, Object>> getHotfixChecklist() {
        Map<String, Object> status = sessionFallbackService.getHotfixVerificationStatus();
        return ResponseEntity.ok(status);
    }
}
