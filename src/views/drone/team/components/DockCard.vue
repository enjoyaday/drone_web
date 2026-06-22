<template>
  <div class="dock-device-wrapper">
    <!-- 任务状态行 -->
    <div class="mission-status-row"  @click="$emit('missionClick', dock)">
      <div class="mission-badge mission-badge--failed">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        <span>执行失败</span>
      </div>
      <span class="plan-btn">新建计划</span>
      <span class="window-icon device-info-btn" @click.stop="$emit('deviceInfo', dock)" title="设备信息">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="18" rx="2"/><line x1="2" y1="9" x2="22" y2="9"/></svg>
      </span>
    </div>

    <!-- 设备内容行 -->
    <div class="device-row">
      <div class="device-left">
        <!-- Dock 名称 -->
        <div class="dock-title-row">
          <span class="dock-label">Dock</span>
          <span class="dock-name">{{ dock.name }}</span>
        </div>

        <!-- 设备空闲中 + 数字 -->
        <div class="status-idle-row" @click="$emit('deviceStatus', dock)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
          <span class="idle-label">设备空闲中</span>
          <span class="idle-badge">2</span>
        </div>

        <!-- 详细状态：电池不在位 -->
        <div class="detail-status-row">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="15" y2="6"/><line x1="9" y1="10" x2="15" y2="10"/></svg>
          <span class="detail-text">飞行器电池不在位，或电量极低已进入休眠模式</span>
        </div>

        <!-- 舱内关机 + N/A -->
        <div class="shutdown-row">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
          <span class="shutdown-text">舱内关机</span>
          <span class="status-na">N/A</span>
        </div>

        <!-- 设备型号 -->
        <div class="model-row">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="15" y2="6"/><line x1="9" y1="10" x2="15" y2="10"/></svg>
          <span class="model-text">{{ dock.type }}</span>
        </div>
      </div>

      <!-- 右侧驾驶舱按钮列 -->
      <div class="device-right" @click="$emit('cockpit', dock)" title="驾驶舱">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface DockInfo {
  id: string; name: string; sn: string; type: string
  status: 'online' | 'offline' | 'error' | 'idle'
  hasWarning?: boolean; location?: { lng: number; lat: number }
  onlineDevices?: number; battery?: number
}

defineProps<{ dock: DockInfo }>()
defineEmits<{ missionClick: [dock: DockInfo]; deviceStatus: [dock: DockInfo]; cockpit: [dock: DockInfo]; deviceInfo: [dock: DockInfo] }>()
</script>

<style scoped>
.dock-device-wrapper { font-size: 12px; color: rgba(255,255,255,0.7); }

/* ====== 任务状态行 ====== */
.mission-status-row {
  display: flex; align-items: center; padding: 8px 0 8px 12px;
  border-bottom: 1px solid rgba(255,255,255,0.04); gap: 8px;
}

.mission-badge {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 2px 8px; border-radius: 4px; font-size: 11px;
}

.mission-badge--failed { background: rgba(255,61,0,0.15); color: #FF6B4A; }
.mission-badge--failed svg { opacity: 0.7; }

.plan-btn {
  flex: 1; text-align: right; font-size: 12px;
  color: rgba(255,255,255,0.45); cursor: pointer;
}

.plan-btn:hover { color: #2d8cf0; }

.window-icon { opacity: 0.2; width: 32px; display: flex; justify-content: center; }
.device-info-btn { cursor: pointer; }
.device-info-btn:hover { opacity: 0.5; }

/* ====== 设备内容 ====== */
.device-row { display: flex; }
.device-left { flex: 1; min-width: 0; }

.dock-title-row {
  padding: 6px 12px; display: flex; align-items: baseline; gap: 6px;
  border-bottom: 1px solid rgba(255,255,255,0.03);
}

.dock-label { font-size: 11px; color: rgba(255,255,255,0.35); }
.dock-name { font-size: 14px; color: rgba(255,255,255,0.85); font-weight: 600; }

/* 空闲中 */
.status-idle-row {
  display: flex; align-items: center; gap: 6px;
  padding: 5px 12px; cursor: pointer;
  border-bottom: 1px solid rgba(255,255,255,0.03);
}

.status-idle-row svg { opacity: 0.35; flex-shrink: 0; }
.idle-label { font-size: 12px; color: rgba(255,255,255,0.6); flex: 1; }
.idle-badge {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 18px; height: 18px; padding: 0 4px;
  background: rgba(0,200,83,0.15); color: #00C853;
  border-radius: 9px; font-size: 11px; font-weight: 600;
}

/* 详细状态 */
.detail-status-row {
  display: flex; align-items: flex-start; gap: 6px;
  padding: 4px 12px;
}

.detail-status-row svg { opacity: 0.35; flex-shrink: 0; margin-top: 1px; }
.detail-text { font-size: 11px; color: rgba(255,255,255,0.35); line-height: 1.4; }

/* 舱内关机 */
.shutdown-row {
  display: flex; align-items: center; gap: 6px;
  padding: 4px 12px; cursor: pointer;
}

.shutdown-row svg { opacity: 0.35; flex-shrink: 0; }
.shutdown-text { font-size: 12px; color: rgba(255,255,255,0.55); flex: 1; }
.status-na { font-size: 12px; color: rgba(255,255,255,0.6); font-family: 'SF Mono', monospace; }

/* 型号 */
.model-row {
  display: flex; align-items: center; gap: 6px;
  padding: 5px 12px 7px; border-top: 1px solid rgba(255,255,255,0.03);
}

.model-row svg { opacity: 0.35; flex-shrink: 0; }
.model-text { font-size: 12px; color: rgba(255,255,255,0.4); }

/* 右侧按钮列 */
.device-right {
  width: 30px; min-width: 30px;
  display: flex; align-items: center; justify-content: center;
  border-left: 1px solid rgba(255,255,255,0.04);
  opacity: 0.15; cursor: pointer;
  transition: all 0.15s;
}

.device-right:hover { opacity: 0.5; background: rgba(45,140,240,0.08); }
</style>
