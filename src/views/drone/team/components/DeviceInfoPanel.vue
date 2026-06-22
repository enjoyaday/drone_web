<template>
  <transition name="slide-panel">
    <div v-if="visible" class="device-debug-overlay" @click.self="$emit('close')">
      <div class="device-debug-box">
        <div class="debug-header">
          <span class="debug-title">设备信息</span>
          <button class="debug-close" @click="$emit('close')">✕</button>
        </div>
        <div class="debug-scroll">
          <div class="status-section">
            <div class="status-row"><span class="status-dot ok" /><span class="status-text">设备连接正常</span></div>
          </div>
          <div class="metrics-grid">
            <div class="metric-cell" v-for="m in metrics" :key="m.label">
              <div class="metric-header">
                <span v-if="m.dot" class="rtk-dot">●</span>
                <span class="metric-value" :class="m.cls">{{ m.value }}</span>
              </div>
              <div class="metric-label">{{ m.label }}</div>
            </div>
          </div>
          <div class="section-divider" />
          <div class="settings-section">
            <div class="section-title">设备设置</div>
            <div class="setting-row" v-for="s in settings" :key="s.label">
              <div class="setting-left">
                <span class="setting-label">{{ s.label }}</span>
                <span v-if="s.info" class="setting-info-icon"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></span>
              </div>
              <div class="setting-right">
                <span class="setting-val">{{ s.value }}</span>
                <span v-if="s.editable !== undefined" class="setting-edit-btn" :class="{ disabled: !s.editable }"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg></span>
              </div>
            </div>
          </div>
          <div class="section-divider" />
          <div class="debug-remote-section">
            <div class="remote-header">
              <span class="section-title">远程调试</span>
              <el-switch v-model="remoteDebug" size="small" />
            </div>
            <div class="remote-items">
              <div class="remote-item" v-for="item in remoteItems" :key="item.label">
                <div class="remote-item-left">
                  <span class="remote-item-icon">{{ item.icon }}</span>
                  <div class="remote-item-info"><span class="remote-item-val">{{ item.value }}</span><span class="remote-item-lbl">{{ item.label }}</span></div>
                </div>
                <button class="remote-action-btn">{{ item.action }}</button>
              </div>
            </div>
            <div class="remote-tip-danger" v-if="remoteDebug">⚠ 远程调试期间，设备将进入维护模式</div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref } from 'vue'
defineProps<{ visible: boolean }>()
defineEmits<{ close: []; infoDetail: [] }>()
const remoteDebug = ref(false)
const metrics = [
  { value: '9', label: '机场搜星', dot: true, cls: 'warn' },
  { value: '0.0 / 78.2 GB', label: '机场存储' },
  { value: '-- / -- GB', label: '飞行器存储' },
  { value: '30 °C', label: '舱内温度', cls: 'white' },
  { value: '空闲中', label: '空调状态' },
  { value: 'RTK 固定解', label: 'RTK 状态' },
]
const settings = [
  { label: '飞行器夜航灯', value: '关闭', editable: false },
  { label: '备降转移高', value: '30 m', info: true },
  { label: '限高', value: '120 m', info: true, editable: false },
  { label: '限远', value: '480 m', info: true, editable: false },
  { label: '避障', value: '开启', info: true, editable: false },
  { label: '运行模式', value: '待命', info: true, editable: true },
]
const remoteItems = [
  { label: '机场系统', value: '工作中', action: '重启', icon: '◉' },
  { label: '舱盖', value: '关', action: '开启', icon: '◻' },
  { label: '推杆', value: '闭合', action: '展开', icon: '◈' },
  { label: '飞行器电源', value: '关机', action: '开机', icon: '⏻' },
  { label: '飞行器充电', value: '未充电', action: '充电', icon: '🔋' },
  { label: '增强图传', value: '--', action: '开启', icon: '📡' },
]
</script>

<style scoped>
.device-debug-overlay { position: fixed; top: 0; left: 0; z-index: 4500; width: 100vw; height: 100vh; background: rgba(0,0,0,0.3); display: flex; justify-content: flex-end; }
.device-debug-box { width: 410px; height: 100%; background: #1A1D2E; border-left: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; box-shadow: -4px 0 24px rgba(0,0,0,0.4); }
.debug-header { display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-bottom: 1px solid rgba(255,255,255,0.06); flex-shrink: 0; }
.debug-title { font-size: 15px; font-weight: 600; color: rgba(255,255,255,0.9); }
.debug-close { width: 24px; height: 24px; border: none; background: transparent; color: rgba(255,255,255,0.3); cursor: pointer; border-radius: 4px; font-size: 14px; display: flex; align-items: center; justify-content: center; }
.debug-close:hover { background: rgba(255,255,255,0.06); color: #fff; }
.debug-scroll { flex: 1; overflow-y: auto; padding: 16px; }
.status-section { padding-bottom: 12px; }
.status-row { display: flex; align-items: center; gap: 8px; }
.status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.status-dot.ok { background: #00C853; }
.status-text { font-size: 13px; color: rgba(255,255,255,0.6); }
.metrics-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.metric-cell { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04); border-radius: 6px; padding: 10px 12px; text-align: center; }
.metric-header { font-size: 15px; font-weight: 600; color: rgba(255,255,255,0.8); display: flex; align-items: center; justify-content: center; gap: 4px; }
.metric-value.warn { color: #FF9900; }
.metric-value.white { color: #fff; }
.rtk-dot { color: #FF9900; font-size: 10px; }
.metric-label { font-size: 10px; color: rgba(255,255,255,0.3); margin-top: 4px; }
.section-divider { height: 1px; background: rgba(255,255,255,0.05); margin: 14px 0; }
.section-title { font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.7); margin-bottom: 10px; }
.setting-row { display: flex; align-items: center; justify-content: space-between; padding: 7px 0; border-bottom: 1px solid rgba(255,255,255,0.02); }
.setting-left { display: flex; align-items: center; gap: 4px; }
.setting-label { font-size: 12px; color: rgba(255,255,255,0.5); }
.setting-info-icon { opacity: 0.25; cursor: pointer; display: flex; }
.setting-info-icon:hover { opacity: 0.45; }
.setting-right { display: flex; align-items: center; gap: 6px; }
.setting-val { font-size: 12px; color: rgba(255,255,255,0.75); }
.setting-edit-btn { opacity: 0.3; cursor: pointer; display: flex; }
.setting-edit-btn:hover { opacity: 0.55; }
.setting-edit-btn.disabled { opacity: 0.1; cursor: not-allowed; }
.debug-remote-section { padding-top: 2px; }
.remote-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.remote-items { display: flex; flex-direction: column; gap: 6px; }
.remote-item { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04); border-radius: 6px; }
.remote-item-left { display: flex; align-items: center; gap: 10px; }
.remote-item-icon { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; opacity: 0.45; font-size: 16px; }
.remote-item-info { display: flex; flex-direction: column; gap: 1px; }
.remote-item-val { font-size: 13px; color: rgba(255,255,255,0.85); }
.remote-item-lbl { font-size: 10px; color: rgba(255,255,255,0.3); }
.remote-action-btn { padding: 4px 12px; border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; background: transparent; color: rgba(255,255,255,0.4); font-size: 11px; cursor: pointer; }
.remote-action-btn:hover { background: rgba(45,140,240,0.08); color: #2d8cf0; border-color: rgba(45,140,240,0.2); }
.remote-tip-danger { color: #e70102; font-size: 11px; margin-top: 10px; padding: 8px; background: rgba(231,1,2,0.06); border-radius: 4px; }
.slide-panel-enter-active, .slide-panel-leave-active { transition: all 0.25s; }
.slide-panel-enter-from, .slide-panel-leave-to { transform: translateX(100%); opacity: 0; }
</style>
