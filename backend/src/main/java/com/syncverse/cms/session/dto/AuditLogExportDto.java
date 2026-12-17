package com.syncverse.cms.session.dto;

import java.io.Serializable;
import java.util.Set;

/**
 * RBAC 세션 감사 로그 내보내기용 DTO
 * 차단(BLOCKED) 또는 이상 징후(SUSPICIOUS)가 확인된 건에 한하여 내보내기 허용
 */
public class AuditLogExportDto implements Serializable {

    private static final long serialVersionUID = 1L;
    private static final Set<String> EXPORTABLE_STATUS_SET = Set.of("BLOCKED", "SUSPICIOUS");

    private Long auditId;
    private String userId;
    private String roleCode;
    private String resourceUri;
    private String action;
    private String status;
    private String fallbackReason;
    private boolean anomaly;
    private String clientIp;
    private String userAgent;
    private String timestamp;

    public AuditLogExportDto() {
    }

    public AuditLogExportDto(Long auditId, String userId, String roleCode, String resourceUri,
                             String action, String status, String fallbackReason,
                             boolean anomaly, String clientIp, String userAgent, String timestamp) {
        this.auditId = auditId;
        this.userId = userId;
        this.roleCode = roleCode;
        this.resourceUri = resourceUri;
        this.action = action;
        this.status = status;
        this.fallbackReason = fallbackReason;
        this.anomaly = anomaly;
        this.clientIp = clientIp;
        this.userAgent = userAgent;
        this.timestamp = timestamp;
    }

    /**
     * 감사 로그 내보내기 대상 여부 검증
     * 규칙: 차단되었거나(BLOCKED) 이상 징후(SUSPICIOUS)가 있는 경우에만 참을 반환
     */
    public boolean isExportEligible() {
        if (this.status != null && EXPORTABLE_STATUS_SET.contains(this.status.toUpperCase())) {
            return true;
        }
        return this.anomaly;
    }

    public Long getAuditId() {
        return auditId;
    }

    public void setAuditId(Long auditId) {
        this.auditId = auditId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getRoleCode() {
        return roleCode;
    }

    public void setRoleCode(String roleCode) {
        this.roleCode = roleCode;
    }

    public String getResourceUri() {
        return resourceUri;
    }

    public void setResourceUri(String resourceUri) {
        this.resourceUri = resourceUri;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getFallbackReason() {
        return fallbackReason;
    }

    public void setFallbackReason(String fallbackReason) {
        this.fallbackReason = fallbackReason;
    }

    public boolean isAnomaly() {
        return anomaly;
    }

    public void setAnomaly(boolean anomaly) {
        this.anomaly = anomaly;
    }

    public String getClientIp() {
        return clientIp;
    }

    public void setClientIp(String clientIp) {
        this.clientIp = clientIp;
    }

    public String getUserAgent() {
        return userAgent;
    }

    public void setUserAgent(String userAgent) {
        this.userAgent = userAgent;
    }

    public String getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(String timestamp) {
        this.timestamp = timestamp;
    }

    @Override
    public String toString() {
        return "AuditLogExportDto{" +
                "auditId=" + auditId +
                ", userId='" + userId + '\'' +
                ", roleCode='" + roleCode + '\'' +
                ", resourceUri='" + resourceUri + '\'' +
                ", action='" + action + '\'' +
                ", status='" + status + '\'' +
                ", fallbackReason='" + fallbackReason + '\'' +
                ", anomaly=" + anomaly +
                ", clientIp='" + clientIp + '\'' +
                ", userAgent='" + userAgent + '\'' +
                ", timestamp='" + timestamp + '\'' +
                '}';
    }
}
