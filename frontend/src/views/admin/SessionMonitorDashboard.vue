<template>
  <div class="session-monitor-dashboard">
    <div class="dashboard-header">
      <div class="header-title">
        <h2>세션 동기화 지연 관제 및 대체 권한 대시보드</h2>
        <p class="subtitle">
          중앙 통합 DB 실시간 직접 조회(No-Cache) 기반 세션 장애 방어 및 RBAC 감사 통제
        </p>
      </div>
      <div class="header-actions">
        <button class="btn btn-outline" @click="refreshData">
          새로고침
        </button>
        <button
          class="btn btn-export"
          :disabled="isExporting"
          @click="handleExportLogs"
        >
          {{ isExporting ? '내보내는 중...' : '보안 감사 로그 내보내기 (BLOCKED/이상징후 한정)' }}
        </button>
      </div>
    </div>

    <!-- 핫픽스 검증 위젯 (INC-2026-BOOT01, rb-sample-003, PR #108) -->
    <div class="widget-section">
      <HotfixChecklistWidget @approval-updated="handleApprovalUpdated" />
    </div>

    <!-- 핵심 지표 카드 -->
    <div class="metrics-grid">
      <div class="metric-card">
        <div class="metric-label">중앙 DB 직접 Fallback 쿼리</div>
        <div class="metric-value">{{ fallbackMetrics.totalDirectQueries }}<span class="unit">건</span></div>
        <div class="metric-tag highlight">캐시 미사용 (Direct DB)</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">역할 Null-Safe 방어 처리</div>
        <div class="metric-value text-success">{{ fallbackMetrics.nullSafeHandled }}<span class="unit">건</span></div>
        <div class="metric-tag">예외 없이 정상 방어</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">차단 / 이상 징후 (BLOCKED/SUSPICIOUS)</div>
        <div class="metric-value text-danger">{{ fallbackMetrics.blockedCount }}<span class="unit">건</span></div>
        <div class="metric-tag danger">내보내기 허용 대상</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">수동 권한 복구 대기 건수</div>
        <div class="metric-value text-warning">{{ reconcileQueue.length }}<span class="unit">건</span></div>
        <div class="metric-tag warning">운영자 직접 확인 필요</div>
      </div>
    </div>

    <!-- 필터 및 검색 바 -->
    <div class="filter-panel">
      <div class="filter-group">
        <label>사용자 ID:</label>
        <input
          type="text"
          v-model="filters.userId"
          placeholder="사용자 ID 검색"
          class="filter-input"
          @keyup.enter="loadAuditLogs"
        />
      </div>
      <div class="filter-group">
        <label>감사 상태:</label>
        <select v-model="filters.status" class="filter-select" @change="loadAuditLogs">
          <option
            v-for="opt in AUDIT_STATUS_OPTIONS"
            :key="opt.value"
            :value="opt.value"
          >
            {{ opt.label }}
          </option>
        </select>
      </div>
      <div class="filter-group checkbox-group">
        <label>
          <input type="checkbox" v-model="filters.onlyAnomaly" @change="loadAuditLogs" />
          이상 징후 및 차단 건만 표시
        </label>
      </div>
      <button class="btn btn-primary" @click="loadAuditLogs">검색</button>
    </div>

    <!-- 감사 로그 테이블 -->
    <div class="table-container">
      <div class="table-header-row">
        <h3>RBAC 세션 감사 및 대체 조회 로그</h3>
        <span class="policy-note">
          * 감사 로그 내보내기는 <strong>차단(BLOCKED) 또는 이상 징후(SUSPICIOUS)</strong> 건에 한하여 수행됩니다.
        </span>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>로그 ID</th>
            <th>사용자 ID</th>
            <th>역할 (Role)</th>
            <th>자원 URI</th>
            <th>Fallback 사유</th>
            <th>상태</th>
            <th>이상 징후</th>
            <th>일시</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="auditLogs.length === 0">
            <td colspan="9" class="no-data">조회된 감사 로그가 없습니다.</td>
          </tr>
          <tr v-for="log in auditLogs" :key="log.auditId">
            <td>#{{ log.auditId }}</td>
            <td><strong>{{ log.userId }}</strong></td>
            <td><code>{{ log.roleCode }}</code></td>
            <td class="uri-cell">{{ log.resourceUri }}</td>
            <td>{{ log.fallbackReason }}</td>
            <td>
              <span class="status-pill" :class="log.status.toLowerCase()">
                {{ log.status }}
              </span>
            </td>
            <td>
              <span v-if="log.anomaly || isSuspiciousOrBlocked(log.status)" class="anomaly-badge">
                탐지됨
              </span>
              <span v-else class="text-muted">-</span>
            </td>
            <td>{{ formatTimestamp(log.timestamp) }}</td>
            <td>
              <button
                class="btn-sm btn-reconcile"
                @click="openReconcileDrawer(log)"
              >
                수동 복구
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 수동 권한 복구 드로어 -->
    <SessionReconcileDrawer
      :is-open="isDrawerOpen"
      :session-item="selectedSessionItem"
      @close="isDrawerOpen = false"
      @reconciled="handleReconcileSuccess"
    />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import HotfixChecklistWidget from '../../components/admin/HotfixChecklistWidget.vue';
import SessionReconcileDrawer from '../../components/admin/SessionReconcileDrawer.vue';
import {
  AuditStatus,
  AUDIT_STATUS_OPTIONS,
  ExportEligibility
} from '../../utils/statusEnums.js';

const isDrawerOpen = ref(false);
const selectedSessionItem = ref(null);
const isExporting = ref(false);

const fallbackMetrics = reactive({
  totalDirectQueries: 124,
  nullSafeHandled: 86,
  blockedCount: 14
});

const reconcileQueue = ref([]);
const auditLogs = ref([]);

const filters = reactive({
  userId: '',
  status: '',
  onlyAnomaly: false
});

const isSuspiciousOrBlocked = (status) => {
  return ExportEligibility.EXPORTABLE_STATUSES.includes(status);
};

const formatTimestamp = (ts) => {
  if (!ts) return '-';
  return ts.replace('T', ' ').substring(0, 19);
};

const loadAuditLogs = async () => {
  try {
    const params = new URLSearchParams();
    if (filters.userId) params.append('userId', filters.userId);
    if (filters.status) params.append('status', filters.status);
    if (filters.onlyAnomaly) params.append('onlyAnomaly', 'true');

    const res = await fetch(`/api/v1/admin/session/audit-logs?${params.toString()}`);
    if (res.ok) {
      auditLogs.value = await res.json();
    }
  } catch (err) {
    console.error('감사 로그 조회 실패:', err);
  }
};

const loadReconcileQueue = async () => {
  try {
    const res = await fetch('/api/v1/admin/session/reconcile-queue');
    if (res.ok) {
      reconcileQueue.value = await res.json();
    }
  } catch (err) {
    console.error('복구 큐 조회 실패:', err);
  }
};

const refreshData = () => {
  loadAuditLogs();
  loadReconcileQueue();
};

const handleExportLogs = async () => {
  isExporting.value = true;
  try {
    const payload = {
      userId: filters.userId,
      startDate: '',
      endDate: ''
    };

    const res = await fetch('/api/v1/admin/session/audit-logs/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rbac_security_audit_export_${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      alert('차단 및 이상 징후 감사 로그가 성공적으로 내보내기되었습니다.');
    } else {
      alert('내보내기 대상 로그가 없거나 조건(BLOCKED/이상징후)을 만족하지 않습니다.');
    }
  } catch (err) {
    console.error('감사 로그 내보내기 실패:', err);
    alert('내보내기 중 오류가 발생했습니다.');
  } finally {
    isExporting.value = false;
  }
};

const openReconcileDrawer = (logItem) => {
  selectedSessionItem.value = logItem;
  isDrawerOpen.value = true;
};

const handleReconcileSuccess = () => {
  refreshData();
};

const handleApprovalUpdated = (event) => {
  console.log('핫픽스 체크리스트 상태 변경:', event);
};

onMounted(() => {
  refreshData();
});
</script>

<style scoped>
.session-monitor-dashboard {
  padding: 1.5rem;
  max-width: 1400px;
  margin: 0 auto;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
}

.header-title h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a202c;
  margin: 0;
}

.subtitle {
  margin: 0.35rem 0 0 0;
  font-size: 0.9rem;
  color: #718096;
}

.header-actions {
  display: flex;
  gap: 0.75rem;
}

.widget-section {
  margin-bottom: 1.5rem;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.metric-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.metric-label {
  font-size: 0.825rem;
  font-weight: 600;
  color: #718096;
}

.metric-value {
  font-size: 1.75rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0.35rem 0;
}

.metric-value .unit {
  font-size: 0.9rem;
  font-weight: 500;
  margin-left: 0.25rem;
  color: #a0aec0;
}

.text-success { color: #38a169; }
.text-danger { color: #e53e3e; }
.text-warning { color: #dd6b20; }

.metric-tag {
  font-size: 0.75rem;
  color: #718096;
}

.metric-tag.highlight {
  color: #3182ce;
  font-weight: 600;
}

.metric-tag.danger {
  color: #e53e3e;
  font-weight: 600;
}

.metric-tag.warning {
  color: #dd6b20;
  font-weight: 600;
}

.filter-panel {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filter-group label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #4a5568;
}

.filter-input, .filter-select {
  padding: 0.4rem 0.65rem;
  border: 1px solid #cbd5e0;
  border-radius: 4px;
  font-size: 0.85rem;
}

.checkbox-group label {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.table-container {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
}

.table-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.table-header-row h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0;
}

.policy-note {
  font-size: 0.8rem;
  color: #c53030;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}

.data-table th, .data-table td {
  padding: 0.75rem 0.5rem;
  text-align: left;
  border-bottom: 1px solid #edf2f7;
}

.data-table th {
  background: #f7fafc;
  color: #4a5568;
  font-weight: 600;
}

.status-pill {
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 700;
}

.status-pill.allowed {
  background: #c6f6d5;
  color: #22543d;
}

.status-pill.blocked {
  background: #fed7d7;
  color: #742a2a;
}

.status-pill.suspicious {
  background: #feebc8;
  color: #7b341e;
}

.anomaly-badge {
  background: #e2e8f0;
  color: #c53030;
  font-weight: 700;
  font-size: 0.75rem;
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
}

.uri-cell {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.btn {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.btn-primary {
  background: #3182ce;
  color: #ffffff;
}

.btn-outline {
  background: transparent;
  border: 1px solid #cbd5e0;
  color: #4a5568;
}

.btn-export {
  background: #2b6cb0;
  color: #ffffff;
}

.btn-sm {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 4px;
  border: 1px solid #cbd5e0;
  cursor: pointer;
}

.btn-reconcile {
  background: #edf2f7;
  color: #2b6cb0;
}

.no-data {
  text-align: center;
  color: #a0aec0;
  padding: 2rem !important;
}
</style>
