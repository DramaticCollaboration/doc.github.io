<template>
  <div v-if="isOpen" class="drawer-overlay" @click.self="handleClose">
    <div class="drawer-container">
      <div class="drawer-header">
        <div class="header-titles">
          <h3>세션 권한 수동 복구 (Manual Reconciliation)</h3>
          <p class="subtitle">세션 지연 건에 대한 운영 담당자 확인 및 복구</p>
        </div>
        <button class="close-btn" @click="handleClose">&times;</button>
      </div>

      <div class="drawer-body">
        <!-- 운영 안내 배너 -->
        <div class="notice-card">
          <div class="notice-icon">&#9888;</div>
          <div class="notice-text">
            <strong>운영 안전장치 준수:</strong>
            권한 복구는 운영 담당자의 수동 확인 후 처리되며, 복구 알림은
            <span class="highlight-admin">관리자(ADMIN)에게만 발송</span>됩니다.
          </div>
        </div>

        <form @submit.prevent="submitReconcile">
          <div class="form-group">
            <label class="form-label">대상 사용자 ID</label>
            <input
              type="text"
              class="form-control readonly"
              :value="sessionItem?.userId || ''"
              readonly
            />
          </div>

          <div class="form-row">
            <div class="form-group col">
              <label class="form-label">기존 토큰/세션 상태</label>
              <input
                type="text"
                class="form-control readonly"
                :value="sessionItem?.roleCode || '누락/지연 (MISSING)'"
                readonly
              />
            </div>
            <div class="form-group col">
              <label class="form-label">Fallback 사유</label>
              <input
                type="text"
                class="form-control readonly"
                :value="sessionItem?.fallbackReason || 'SESSION_SYNC_DELAY'"
                readonly
              />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label required">복구 적용 역할 (Resolved Role)</label>
            <select
              v-model="formData.resolvedRole"
              class="form-control"
              required
            >
              <option value="ROLE_ADMIN">ROLE_ADMIN (시스템 관리자)</option>
              <option value="ROLE_OPERATOR">ROLE_OPERATOR (운영 담당자)</option>
              <option value="ROLE_EDITOR">ROLE_EDITOR (콘텐츠 편집자)</option>
              <option value="ROLE_USER">ROLE_USER (일반 사용자)</option>
            </select>
            <small class="helper-text">중앙 통합 DB 기준 최신 정상 역할을 선택하십시오.</small>
          </div>

          <div class="form-group">
            <label class="form-label required">운영 담당자 사번/ID</label>
            <input
              type="text"
              v-model="formData.operatorId"
              class="form-control"
              placeholder="예: OPS-94812"
              required
            />
          </div>

          <div class="form-group">
            <label class="form-label required">수동 복구 사유 및 점검 내용</label>
            <textarea
              v-model="formData.resolutionNotes"
              class="form-control textarea"
              rows="3"
              placeholder="세션 동기화 지연 확인 및 DB 정합성 대조 완료 후 수동 복구 승인"
              required
            ></textarea>
          </div>

          <div class="admin-alert-banner">
            <span class="bell-icon">&#128276;</span>
            <span class="alert-desc">
              복구 확정 시 <strong>관리자 단독 알림 채널({{ NotificationScope.ADMIN_ONLY }})</strong>로 즉각 전송됩니다.
            </span>
          </div>

          <div class="drawer-footer">
            <button type="button" class="btn btn-secondary" @click="handleClose">
              취소
            </button>
            <button
              type="submit"
              class="btn btn-primary"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? '복구 처리 중...' : '수동 복구 확정 및 알림 발송' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, watch } from 'vue';
import {
  NotificationScope,
  ReconcileMode
} from '../../utils/statusEnums.js';

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  sessionItem: {
    type: Object,
    default: () => null
  }
});

const emit = defineEmits(['close', 'reconciled']);

const isSubmitting = ref(false);
const formData = reactive({
  resolvedRole: 'ROLE_USER',
  operatorId: '',
  resolutionNotes: ''
});

watch(() => props.sessionItem, (newItem) => {
  if (newItem) {
    formData.resolvedRole = newItem.roleCode && newItem.roleCode !== 'UNKNOWN'
      ? newItem.roleCode
      : 'ROLE_USER';
    formData.operatorId = '';
    formData.resolutionNotes = '';
  }
}, { immediate: true });

const handleClose = () => {
  emit('close');
};

const submitReconcile = async () => {
  if (!formData.operatorId.trim() || !formData.resolutionNotes.trim()) {
    alert('운영자 ID와 복구 사유를 반드시 입력하십시오.');
    return;
  }

  isSubmitting.value = true;
  try {
    const payload = {
      userId: props.sessionItem?.userId || '',
      operatorId: formData.operatorId.trim(),
      resolvedRole: formData.resolvedRole,
      resolutionNotes: formData.resolutionNotes.trim(),
      reconcileMode: ReconcileMode.MANUAL,
      notificationScope: NotificationScope.ADMIN_ONLY
    };

    const res = await fetch('/api/v1/admin/session/reconcile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      const result = await res.json();
      alert(`[수동 복구 완료] ${result.message || '관리자 알림이 발송되었습니다.'}`);
      emit('reconciled', result);
      handleClose();
    } else {
      const err = await res.json();
      alert(`복구 처리 실패: ${err.message || '오류가 발생했습니다.'}`);
    }
  } catch (error) {
    console.error('수동 복구 API 호출 오류:', error);
    alert('서버와 통신 중 오류가 발생했습니다.');
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.drawer-overlay { 
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
}

.drawer-container {
  width: 520px;
  background: #ffffff;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: -4px 0 16px rgba(0, 0, 0, 0.15);
  animation: slideIn 0.25s ease-out;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

.drawer-header {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #edf2f7;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.header-titles h3 {
  margin: 0;
  font-size: 1.15rem;
  color: #1a202c;
}

.subtitle {
  margin: 0.25rem 0 0 0;
  font-size: 0.8rem;
  color: #718096;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #a0aec0;
  cursor: pointer;
}

.drawer-body {
  padding: 1.5rem;
  flex: 1;
  overflow-y: auto;
}

.notice-card {
  background: #fffaf0;
  border-left: 4px solid #dd6b20;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.notice-icon {
  font-size: 1.25rem;
  color: #dd6b20;
}

.notice-text {
  font-size: 0.8rem;
  color: #7b341e;
  line-height: 1.4;
}

.highlight-admin {
  font-weight: 700;
  color: #c53030;
  text-decoration: underline;
}

.form-group {
  margin-bottom: 1rem;
}

.form-row {
  display: flex;
  gap: 0.75rem;
}

.form-row .col {
  flex: 1;
}

.form-label {
  display: block;
  font-size: 0.825rem;
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 0.35rem;
}

.form-label.required::after {
  content: ' *';
  color: #e53e3e;
}

.form-control {
  width: 100%;
  padding: 0.5rem 0.75rem;
  font-size: 0.85rem;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  box-sizing: border-box;
}

.form-control.readonly {
  background: #f7fafc;
  color: #718096;
  border-color: #e2e8f0;
}

.form-control.textarea {
  resize: vertical;
}

.helper-text {
  font-size: 0.75rem;
  color: #718096;
  margin-top: 0.25rem;
  display: block;
}

.admin-alert-banner {
  background: #ebf8ff;
  border: 1px solid #bee3f8;
  border-radius: 6px;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.25rem;
  margin-bottom: 1.5rem;
}

.bell-icon {
  font-size: 1.1rem;
}

.alert-desc {
  font-size: 0.8rem;
  color: #2b6cb0;
}

.drawer-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  border-top: 1px solid #edf2f7;
  padding-top: 1rem;
}

.btn {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.btn-secondary {
  background: #edf2f7;
  color: #4a5568;
}

.btn-primary {
  background: #3182ce;
  color: #ffffff;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
