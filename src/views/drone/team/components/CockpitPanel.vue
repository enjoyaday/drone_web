<template>
  <transition name="slide-panel">
    <div v-if="visible" class="cockpit-overlay" @click.self="$emit('close')">
      <div class="cockpit-live-panel">
        <!-- ====== LEFT: Device Model Display (52px) ====== -->
        <div class="device-model-bar" :class="{ warning: hasWarning }">
          <div class="device-model-content">
            <span class="device-model-text">{{ dockName }}</span>
          </div>
        </div>

        <!-- ====== MAIN CONTENT ====== -->
        <div class="cockpit-main">
          <!-- Header: Device SN + Close -->
          <div class="cockpit-top-bar">
            <div class="cockpit-top-left">
              <span class="cockpit-device-sn">{{ deviceSn }}</span>
              <span class="cockpit-status-tag" :class="deviceStatus">{{ statusLabel }}</span>
            </div>
            <div class="cockpit-top-right">
              <button class="cockpit-icon-btn" title="设置">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              </button>
              <button class="cockpit-icon-btn" @click="$emit('close')" title="关闭">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>

          <!-- ====== DEVICE STATUS ROW ====== -->
          <div class="status-row">
            <div class="status-item">
              <span class="status-label">RTK</span>
              <span class="status-value dim">--</span>
            </div>
            <div class="status-split" />
            <div class="status-item">
              <span class="status-label">电量</span>
              <span class="status-value dim">--</span>
            </div>
            <div class="status-split" />
            <div class="status-item">
              <span class="status-label">ALT</span>
              <span class="status-value dim">--</span>
            </div>
            <div class="status-split" />
            <div class="status-item">
              <span class="status-label">H.S</span>
              <span class="status-value dim">--</span>
            </div>
            <div class="status-spacer" />
            <div class="status-item right">
              <span class="status-label">温度</span>
              <span class="status-value">28.3 °C</span>
            </div>
            <div class="status-split" />
            <div class="status-item right">
              <span class="status-label">速率</span>
              <span class="status-value dim">4 KB/s</span>
            </div>
          </div>

          <!-- ====== LIVE VIDEO AREA ====== -->
          <div class="live-video-area">
            <div class="live-no-signal">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" opacity="0.2"><rect x="2" y="4" width="20" height="14" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M8 22h8M12 18v4"/></svg>
              <span class="no-signal-text">当前设备已关机，无法进行直播</span>
            </div>

            <!-- Share button -->
            <div class="live-share-btn" @click="$emit('shareLive')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M15.5 6.5l-7.5 4.5M15.5 17.5l-7.5-4.5"/></svg>
            </div>
          </div>

          <!-- ====== FLIGHT CONTROL ROW ====== -->
          <div class="flight-control-row">
            <!-- Virtual Cockpit button -->
            <button class="virtual-cockpit-btn" @click="openDRC">
              <div class="vc-btn-content">
                <span class="vc-btn-text">虚拟座舱</span>
              </div>
            </button>

            <!-- Drone Flight Control button -->
            <button class="drone-ctrl-btn" @click="toggleFlightControl" :class="{ active: flightControlActive }">
              <div class="dc-icon" :class="{ selected: flightControlActive }">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
              </div>
            </button>
          </div>

          <!-- ====== FLIGHT CONTROL EXPANDED (when drone button active) ====== -->
          <div v-if="flightControlActive" class="flight-control-expanded">
            <div class="fc-grid">
              <button class="fc-btn primary" @click="sendCmd('takeoff')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 22 2 22"/></svg>
                <span>一键起飞</span>
              </button>
              <button class="fc-btn" @click="sendCmd('land')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 22 22 2 2 2"/></svg>
                <span>降落</span>
              </button>
              <button class="fc-btn" @click="sendCmd('rtl')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                <span>返航</span>
              </button>
              <button class="fc-btn danger" @click="sendCmd('stop')">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
                <span>紧急停机</span>
              </button>
            </div>
            <!-- Gimbal control -->
            <div class="fc-gimbal">
              <div class="gimbal-pad">
                <div class="gimbal-center" />
                <button class="gimbal-btn up" @mousedown="startGimbal('up')" @mouseup="stopGimbal">▲</button>
                <button class="gimbal-btn down" @mousedown="startGimbal('down')" @mouseup="stopGimbal">▼</button>
                <button class="gimbal-btn left" @mousedown="startGimbal('left')" @mouseup="stopGimbal">◀</button>
                <button class="gimbal-btn right" @mousedown="startGimbal('right')" @mouseup="stopGimbal">▶</button>
              </div>
              <div class="gimbal-quick">
                <button @click="sendCmd('gimbalReset')">回中</button>
                <button @click="sendCmd('gimbalDown')">朝下</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

defineProps<{ visible: boolean; dockName?: string }>()
defineEmits<{ close: []; shareLive: [] }>()

const deviceSn = ref('4TADL2P001003H')
const deviceStatus = ref('offline')
const hasWarning = ref(false)
const flightControlActive = ref(false)
let gimbalTimer: ReturnType<typeof setInterval> | null = null

const statusLabel = ref('设备离线')

function openDRC() { ElMessage.info('进入虚拟座舱 (DRC 远程控制)') }
function toggleFlightControl() { flightControlActive.value = !flightControlActive.value }
function sendCmd(cmd: string) {
  const labels: Record<string, string> = { takeoff: '一键起飞', land: '降落', rtl: '返航', stop: '紧急停机', gimbalReset: '云台回中', gimbalDown: '云台朝下' }
  ElMessage.info(`${labels[cmd] || cmd} 指令已发送`)
}
function startGimbal(dir: string) {}
function stopGimbal() {}
</script>

<style scoped>
.cockpit-overlay { position: fixed; top: 0; left: 0; z-index: 4500; width: 100vw; height: 100vh; background: rgba(0,0,0,0.2); display: flex; justify-content: flex-end; }
.cockpit-live-panel { height: 100%; display: flex; box-shadow: -4px 0 24px rgba(0,0,0,0.5); }

/* ====== Device Model Bar (52px left) ====== */
.device-model-bar {
  width: 52px; min-width: 52px; height: 100%;
  background: #3d3d3d;
  display: flex; align-items: center; justify-content: center;
}
.device-model-bar.warning {
  background: repeating-linear-gradient(60deg, #f7bc00, #f7bc00 5px, #000 0 10px);
  padding: 4px;
}
.device-model-content {
  width: 100%; height: 100%;
  background: #3d3d3d;
  display: flex; align-items: center; justify-content: center;
}
.device-model-text {
  writing-mode: vertical-lr;
  font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.6);
  letter-spacing: 2px;
}

/* ====== Main Content ====== */
.cockpit-main {
  width: 360px; background: var(--fh2-model-content-bg-color, #1c1c1c);
  display: flex; flex-direction: column;
  border-left: 1px solid rgba(255,255,255,0.06);
}

/* Top bar */
.cockpit-top-bar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 8px 12px; flex-shrink: 0;
}
.cockpit-top-left { display: flex; align-items: center; gap: 8px; }
.cockpit-device-sn { font-size: 11px; color: rgba(255,255,255,0.4); font-family: 'SF Mono', monospace; }
.cockpit-status-tag { font-size: 10px; padding: 1px 6px; border-radius: 2px; }
.cockpit-status-tag.offline { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.3); }
.cockpit-status-tag.online { background: rgba(0,200,83,0.12); color: #00C853; }
.cockpit-top-right { display: flex; gap: 2px; }
.cockpit-icon-btn {
  width: 24px; height: 24px; border: none; background: transparent;
  color: rgba(255,255,255,0.3); cursor: pointer; border-radius: 2px;
  display: flex; align-items: center; justify-content: center;
}
.cockpit-icon-btn:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.6); }

/* ====== Device Status Row ====== */
.status-row {
  display: flex; align-items: center;
  padding: 6px 12px; gap: 0;
  border-top: 1px solid rgba(255,255,255,0.04);
  border-bottom: 1px solid rgba(255,255,255,0.04);
  flex-shrink: 0;
}
.status-item { display: flex; align-items: center; gap: 4px; }
.status-item.right { margin-left: 0; }
.status-label { font-size: 10px; color: rgba(255,255,255,0.3); text-transform: uppercase; }
.status-value { font-size: 12px; color: rgba(255,255,255,0.75); font-weight: 500; }
.status-value.dim { color: rgba(255,255,255,0.25); }
.status-split { width: 1px; height: 12px; background: rgba(255,255,255,0.08); margin: 0 8px; }
.status-spacer { flex: 1; }

/* ====== Live Video Area ====== */
.live-video-area {
  flex: 1; position: relative;
  background: rgba(0,0,0,0.4);
  display: flex; align-items: center; justify-content: center;
  min-height: 200px;
}
.live-no-signal {
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  color: rgba(255,255,255,0.15);
}
.no-signal-text { font-size: 11px; color: rgba(255,255,255,0.2); }
.live-share-btn {
  position: absolute; top: 8px; right: 8px;
  width: 28px; height: 28px;
  background: var(--fh2-sub-primary-color, #3c3c3c);
  border: none; border-radius: 2px;
  color: rgba(255,255,255,0.5); cursor: pointer;
  display: flex; align-items: center; justify-content: center;
}
.live-share-btn:hover { background: var(--fh2-sub-primary-hover-color, #5d5f61); color: #fff; }

/* ====== Flight Control Row ====== */
.flight-control-row {
  display: flex; align-items: center; gap: 8px;
  padding: 8px 12px; flex-shrink: 0;
  border-top: 1px solid rgba(255,255,255,0.04);
}

/* Virtual Cockpit button */
.virtual-cockpit-btn {
  flex: 1; height: 32px; border: none; border-radius: 2px;
  background: var(--fh2-sub-primary-color, #3c3c3c);
  color: #fff; cursor: pointer; font-size: 13px;
  transition: all 0.15s;
}
.virtual-cockpit-btn:hover { background: var(--fh2-sub-primary-hover-color, #5d5f61); }
.vc-btn-content { display: flex; align-items: center; justify-content: center; height: 100%; }

/* Drone control icon button */
.drone-ctrl-btn {
  width: 32px; height: 32px; min-width: 32px;
  border: none; background: var(--fh2-sub-primary-color, #3c3c3c);
  border-radius: 2px; cursor: pointer; padding: 0;
  display: flex; align-items: center; justify-content: flex-start;
  transition: all 0.15s;
}
.drone-ctrl-btn:hover { background: var(--fh2-sub-primary-hover-color, #5d5f61); }
.dc-icon {
  width: 24px; height: 24px; border-radius: 2px;
  background: #717171; display: flex; align-items: center; justify-content: center;
}
.dc-icon.selected { background: var(--fh2-primary-color, #2d8cf0); }

/* ====== Flight Control Expanded ====== */
.flight-control-expanded {
  padding: 10px 12px; flex-shrink: 0;
  border-top: 1px solid rgba(255,255,255,0.04);
  background: rgba(0,0,0,0.2);
}
.fc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; }
.fc-btn {
  display: flex; flex-direction: column; align-items: center; gap: 3px;
  padding: 10px 8px; border: 1px solid rgba(255,255,255,0.06); border-radius: 4px;
  background: transparent; color: rgba(255,255,255,0.5); cursor: pointer;
  font-size: 11px; transition: all 0.15s;
}
.fc-btn:hover { background: rgba(255,255,255,0.04); border-color: rgba(255,255,255,0.1); color: rgba(255,255,255,0.8); }
.fc-btn.primary { background: rgba(45,140,240,0.06); border-color: rgba(45,140,240,0.15); color: #2d8cf0; }
.fc-btn.primary:hover { background: rgba(45,140,240,0.12); }
.fc-btn.danger { color: rgba(255,61,0,0.5); }
.fc-btn.danger:hover { background: rgba(255,61,0,0.06); border-color: rgba(255,61,0,0.15); color: #FF3D00; }

.fc-gimbal { display: flex; align-items: center; gap: 12px; justify-content: center; }
.gimbal-pad { position: relative; width: 80px; height: 80px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04); border-radius: 50%; }
.gimbal-center { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); width: 8px; height: 8px; background: rgba(45,140,240,0.3); border-radius: 50%; }
.gimbal-btn { position: absolute; width: 22px; height: 22px; border: none; background: rgba(255,255,255,0.03); color: rgba(255,255,255,0.3); cursor: pointer; border-radius: 3px; font-size: 10px; display: flex; align-items: center; justify-content: center; }
.gimbal-btn:hover { background: rgba(45,140,240,0.1); color: #2d8cf0; }
.gimbal-btn.up { top: 4px; left: 50%; transform: translateX(-50%); }
.gimbal-btn.down { bottom: 4px; left: 50%; transform: translateX(-50%); }
.gimbal-btn.left { left: 4px; top: 50%; transform: translateY(-50%); }
.gimbal-btn.right { right: 4px; top: 50%; transform: translateY(-50%); }
.gimbal-quick { display: flex; flex-direction: column; gap: 4px; }
.gimbal-quick button { padding: 4px 10px; border: 1px solid rgba(255,255,255,0.06); border-radius: 2px; background: transparent; color: rgba(255,255,255,0.3); font-size: 10px; cursor: pointer; }
.gimbal-quick button:hover { background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.6); }

.slide-panel-enter-active, .slide-panel-leave-active { transition: all 0.2s; }
.slide-panel-enter-from, .slide-panel-leave-to { transform: translateX(100%); opacity: 0; }
</style>
