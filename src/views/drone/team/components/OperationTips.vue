<template>
  <!-- 操作提示弹窗 -->
  <transition name="fade">
    <div v-if="visible" class="operation-tips-overlay" @click.self="$emit('close')">
      <div class="operation-tips-panel">
        <div class="tips-header">
          <span class="tips-title">操作提示</span>
          <button class="tips-close" @click="$emit('close')">✕</button>
        </div>
        <div class="tips-body">
          <div class="tips-section">
            <div class="tips-section-title">鼠标操作</div>
            <div class="tips-row" v-for="tip in mouseTips" :key="tip.label">
              <span class="tips-icon"><component :is="tip.icon" /></span>
              <span class="tips-label">{{ tip.label }}</span>
            </div>
          </div>
          <div class="tips-divider" />
          <div class="tips-section">
            <div class="tips-section-title">键盘操作</div>
            <div class="tips-row" v-for="tip in keyboardTips" :key="tip.label">
              <span class="tips-key">{{ tip.key }}</span>
              <span class="tips-label">{{ tip.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { Aim, FullScreen, MagicStick, ScaleToOriginal } from '@element-plus/icons-vue'

defineProps<{ visible: boolean }>()
defineEmits<{ close: [] }>()

const mouseTips = [
  { icon: Aim, label: '水平移动地图' },
  { icon: FullScreen, label: '旋转地图' },
  { icon: ScaleToOriginal, label: '缩放地图' },
  { icon: MagicStick, label: '环顾四周' },
  { icon: Aim, label: '查看模型垂直面' },
]

const keyboardTips = [
  { key: 'Ctrl +', label: '加速移动' },
  { key: 'Alt +', label: '极速移动' },
  { key: 'Shift +', label: '缓动' },
]
</script>

<style scoped>
.operation-tips-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,0.3);
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.operation-tips-panel {
  width: 420px;
  max-height: 80vh;
  background: #1A1D2E;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  overflow: hidden;
}

.tips-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.tips-title {
  font-size: 15px;
  font-weight: 600;
  color: rgba(255,255,255,0.9);
}

.tips-close {
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  color: rgba(255,255,255,0.4);
  cursor: pointer;
  border-radius: 4px;
  font-size: 14px;
}

.tips-close:hover { background: rgba(255,255,255,0.06); color: #fff; }

.tips-body {
  padding: 16px 20px;
}

.tips-section { margin-bottom: 12px; }

.tips-section-title {
  font-size: 12px;
  color: rgba(255,255,255,0.35);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.tips-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  font-size: 13px;
  color: rgba(255,255,255,0.7);
}

.tips-icon {
  display: flex;
  width: 20px;
  opacity: 0.5;
}

.tips-key {
  display: inline-flex;
  align-items: center;
  padding: 1px 8px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 4px;
  font-size: 11px;
  font-family: 'SF Mono', monospace;
  color: rgba(255,255,255,0.6);
  min-width: 48px;
}

.tips-divider {
  height: 1px;
  background: rgba(255,255,255,0.06);
  margin: 12px 0;
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
