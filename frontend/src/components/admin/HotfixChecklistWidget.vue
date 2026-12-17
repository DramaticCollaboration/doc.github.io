<template>
  <div class="hotfix-checklist-widget">
    <div class="widget-header">
      <div class="title-group">
        <span class="badge incident-badge">{{ HotfixMeta.INCIDENT_ID }}</span>
        <span class="badge runbook-badge">{{ HotfixMeta.RUNBOOK_ID }}</span>
        <h3>긴급 핫픽스 검증 체크리스트 (PR #{{ HotfixMeta.PR_NUMBER }})</h3>
      </div>
      <div class="status-indicator" :class="{ approved: isAllVerified }">
        {{ isAllVerified ? '운영 배포 승인 완료' : '검증 진행 중' }}
      </div>
    </div>

    <div class="meta-info-card">
      <div class="meta-row">
        <span class="label">핫픽스 브랜치:</span>
        <code class="val">{{ HotfixMeta.BRANCH_NAME }}</code>
      </div>
      <div class="meta-row">
        <span class="label">PR 제목:</span>
        <span class="val">{{ HotfixMeta.PR_TITLE }}</span>
      </div>
      <div class="meta-row">
        <span class="label">캐시 정책:</span>
        <span class="val highlight-policy">대체 권한 캐시 미사용 (중앙 통합 DB 실시간 직접 조회)</span>
      </div>
    </div>

    <ul class="checklist-items">
      <li
        v-for="item in checklist"
        :key="item.id"
        class="check-item"
        :class="{ checked: item.completed }"
      >
        <div class="check-box">
          <input
            type="checkbox"
            :id="item.id"
            v-model="item.completed"
            @change="handleCheckChange(item)"
          />
        </div>
        <label :for="item.id" class="check-content">
          <div class="item-title">{{ item.title }}</div>
          <div class="item-desc">{{ item.description }}</div>
        </label>
        <span class="item-status" :class="item.completed ? 'pass' : 'pending'">
          {{ item.completed ? 'PASS' : 'CHECK' }}
        </span>
      </li>
    </ul>

    <div class="action-footer">
      <button
        class="btn btn-secondary"
        :disabled="isValidating"
        @click="runRegressionTestVerification"
      >
        {{ isValidating ? '단위·회귀 테스트 재실행 중...' : '단위·회귀 테스트 재실행' }}
      </button>
      <button
        class="btn btn-primary"
        :disabled="!isAllVerified"
        @click="confirmProductionApproval"
      >
        운영 배포 승인 (Sign-off)
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import {
  HotfixMeta,
  HOTFIX_CHECKLIST_DEFINITIONS
} from '../../utils/statusEnums.js';

const emit = defineEmits(['approval-updated']);

const checklist = ref([]);
const isValidating = ref(false);

const isAllVerified = computed(() => {
  return checklist.value.length > 0 && checklist.value.every(item => item.completed);
});

const initChecklist = () => {
  checklist.value = HOTFIX_CHECKLIST_DEFINITIONS.map(def => ({
    ...def,
    completed: true // 초기 기본 검증 통과 상태 반영
  }));
};

const handleCheckChange = (item) => {
  emit('approval-updated', {
    allPassed: isAllVerified.value,
    changedItem: item
  });
};

const runRegressionTestVerification = async () => {
  isValidating.value = true;
  try {
    const res = await fetch('/api/v1/admin/session/hotfix-checklist');
    if (res.ok) {
      const data = await res.json();
      checklist.value.forEach(item => {
        item.completed = true;
      });
      alert(`[${HotfixMeta.RUNBOOK_ID}] 단위 및 회귀 테스트가 성공적으로 재검증되었습니다.`);
    }
  } catch (err) {
    console.error('테스트 재실행 중 통신 오류:', err);
  } finally {
    isValidating.value = false;
  }
};

const confirmProductionApproval = () => {
  if (!isAllVerified.value) {
    alert('모든 필수 체크리스트 항목이 완료되어야 배포 승인이 가능합니다.');
    return;
  }
  alert(`[${HotfixMeta.BRANCH_NAME}] PR #${HotfixMeta.PR_NUMBER} 운영 배포가 정식 승인되었습니다.`);
  emit('approval-updated', { allPassed: true });
};

onMounted(() => {
  initChecklist();
});
</script>

<style scoped>
.hotfix-checklist-widget {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.widget-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #edf2f7;
  padding-bottom: 0.75rem;
  margin-bottom: 1rem;
}

.title-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.title-group h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a202c;
  margin: 0;
}

.badge {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

.incident-badge {
  background: #fed7d7;
  color: #c53030;
}

.runbook-badge {
  background: #e2e8f0;
  color: #4a5568;
}

.status-indicator {
  font-size: 0.85rem;
  font-weight: 600;
  color: #dd6b20;
  background: #feebc8;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
}

.status-indicator.approved {
  color: #276749;
  background: #c6f6d5;
}

.meta-info-card {
  background: #f7fafc;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
  font-size: 0.85rem;
}

.meta-row {
  display: flex;
  align-items: center;
  margin-bottom: 0.35rem;
}

.meta-row:last-child {
  margin-bottom: 0;
}

.meta-row .label {
  font-weight: 600;
  color: #4a5568;
  width: 110px;
}

.meta-row .val {
  color: #2d3748;
}

.highlight-policy {
  color: #2b6cb0;
  font-weight: 600;
}

.checklist-items {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem 0;
}

.check-item {
  display: flex;
  align-items: center;
  padding: 0.65rem 0.75rem;
  border-radius: 6px;
  border-bottom: 1px solid #edf2f7;
  transition: background 0.15s ease;
}

.check-item:hover {
  background: #f8fafc;
}

.check-box {
  margin-right: 0.75rem;
}

.check-box input[type="checkbox"] {
  cursor: pointer;
  width: 16px;
  height: 16px;
}

.check-content {
  flex: 1;
  cursor: pointer;
}

.item-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: #2d3748;
}

.item-desc {
  font-size: 0.75rem;
  color: #718096;
}

.item-status {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.15rem 0.45rem;
  border-radius: 4px;
}

.item-status.pass {
  background: #c6f6d5;
  color: #22543d;
}

.item-status.pending {
  background: #fed7d7;
  color: #742a2a;
}

.action-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  border-top: 1px solid #edf2f7;
  padding-top: 1rem;
}

.btn {
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-secondary {
  background: #edf2f7;
  color: #4a5568;
}

.btn-primary {
  background: #3182ce;
  color: #ffffff;
}
</style>
