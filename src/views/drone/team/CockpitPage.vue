<template>
  <div class="cockpit-page table-body-container layout-padding">
    <!-- Top status bar -->
    <div class="cockpit-topbar">
      <div class="cockpit-status">
        <span class="status-indicator offline" />
        <span class="status-text">无控制权-状态异常</span>
      </div>
      <div class="cockpit-topbar-right">
        <button class="cockpit-topbar-btn" @click="$emit('back')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>

    <!-- Tabs -->
    <div class="cockpit-tabs">
      <button class="cockpit-tab active">云端智能算法</button>
    </div>

    <!-- Body: split layout -->
    <div class="cockpit-body">
      <!-- LEFT: Device Info + Live -->
      <div class="cp-left">
        <div class="cp-device-bar">
          <div class="cp-device-model"><span>Dock</span></div>
          <div class="cp-device-status">
            <span class="cp-ds"><i>RTK</i><b class="dim">--</b></span><span class="cp-ds-split"/>
            <span class="cp-ds"><i>电量</i><b class="dim">--</b></span><span class="cp-ds-split"/>
            <span class="cp-ds"><i>ALT</i><b class="dim">--</b></span><span class="cp-ds-split"/>
            <span class="cp-ds"><i>H.S</i><b class="dim">--</b></span>
            <span class="cp-ds-spacer"/>
            <span class="cp-ds"><i>温度</i><b>28.3 °C</b></span><span class="cp-ds-split"/>
            <span class="cp-ds"><i>速率</i><b class="dim">2 KB/s</b></span>
          </div>
        </div>

        <div class="cp-live">
          <div class="cp-live-no-signal">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" opacity="0.15"><rect x="2" y="4" width="20" height="14" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M8 22h8M12 18v4"/></svg>
            <span>当前设备已离线，无法进行直播</span>
          </div>
          <div class="cp-live-share">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M15.5 6.5l-7.5 4.5M15.5 17.5l-7.5-4.5"/></svg>
          </div>
        </div>

        <div class="cp-ctrl-row">
          <button class="cp-ctrl-btn primary">虚拟座舱</button>
          <button class="cp-ctrl-icon">
            <span class="cp-ctrl-icon-box"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></span>
          </button>
        </div>
      </div>

      <!-- RIGHT: Instruments + Cesium Map -->
      <div class="cp-right">
        <!-- Flight instruments overlay -->
        <div class="cp-instruments">
          <div class="cp-alt"><span class="cp-instr-val">300 m</span></div>
          <div class="cp-heading"><span class="cp-instr-val">000</span><span class="cp-instr-unit">°</span></div>
          <div class="cp-compass">N</div>
          <div class="cp-mode">3D</div>
        </div>

        <!-- Cesium Map -->
        <div class="cp-map-wrap">
          <div ref="cockpitMapRef" id="cockpit-map" class="cp-cesium-map" />
          <div class="cp-map-ctrls">
            <button class="cp-mc-btn" @click="zoomIn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
            <div class="cp-mc-div"/>
            <button class="cp-mc-btn" @click="zoomOut"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
          </div>
          <div class="cp-map-coords"><span>ASL: 3.2 m</span><span class="cp-coord-s">|</span><span>HAE: 0 m</span><span class="cp-coord-s">|</span><span>WGS 84</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
defineEmits<{ back: [] }>()
const cockpitMapRef = ref<HTMLDivElement | null>(null)
let viewer: any = null

function initCesium() {
  if (!cockpitMapRef.value || typeof Cesium === 'undefined') return
  const token = '9bc6e9ae756743e011a53644b939f0dc'
  viewer = new Cesium.Viewer('cockpit-map', {
    imageryProvider: new Cesium.UrlTemplateImageryProvider({ url: 'http://t{s}.tianditu.gov.cn/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=' + token, subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'], maximumLevel: 18, enablePickFeatures: false }),
    baseLayerPicker: false, geocoder: false, homeButton: false, sceneModePicker: false, navigationHelpButton: false, animation: false, timeline: false, fullscreenButton: false, infoBox: false, selectionIndicator: false,
  })
  viewer.camera.setView({ destination: Cesium.Cartesian3.fromDegrees(113.95, 22.55, 8000), orientation: { heading: 0, pitch: Cesium.Math.toRadians(-60), roll: 0 } })
}
function zoomIn() { viewer?.camera.zoomIn(500) }
function zoomOut() { viewer?.camera.zoomOut(500) }
onMounted(() => { nextTick(() => { try { initCesium() } catch(e) { console.warn(e) } }) })
onUnmounted(() => { if (viewer) { viewer.destroy(); viewer = null } })
</script>

<style scoped>
.cockpit-page { width: 100vw; height: 100vh; display: flex; flex-direction: column; background: var(--fh2-basic-bg-color, #232323); color: rgba(255,255,255,0.75); font-family: -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif; font-size: 13px; overflow: hidden; }

.cockpit-topbar { display: flex; align-items: center; justify-content: space-between; padding: 8px 16px; background: var(--fh2-sub-bg-color, #282828); border-bottom: 1px solid rgba(255,255,255,0.04); flex-shrink: 0; }
.cockpit-status { display: flex; align-items: center; gap: 8px; }
.status-indicator { width: 8px; height: 8px; border-radius: 50%; }
.status-indicator.offline { background: #a7a7a7; }
.status-text { font-size: 13px; color: rgba(255,255,255,0.6); }
.cockpit-topbar-btn { width: 28px; height: 28px; border: none; background: transparent; color: rgba(255,255,255,0.3); cursor: pointer; border-radius: 4px; display: flex; align-items: center; justify-content: center; }
.cockpit-topbar-btn:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.6); }

.cockpit-tabs { display: flex; padding: 0 16px; background: var(--fh2-sub-bg-color, #282828); border-bottom: 1px solid rgba(255,255,255,0.04); flex-shrink: 0; }
.cockpit-tab { padding: 10px 16px; border: none; background: transparent; color: rgba(255,255,255,0.4); font-size: 13px; cursor: pointer; border-bottom: 2px solid transparent; }
.cockpit-tab.active { color: var(--fh2-primary-color, #2d8cf0); border-bottom-color: var(--fh2-primary-color, #2d8cf0); }

.cockpit-body { flex: 1; display: flex; overflow: hidden; }

/* LEFT */
.cp-left { width: 360px; min-width: 360px; display: flex; flex-direction: column; border-right: 1px solid rgba(255,255,255,0.04); background: var(--fh2-sub-bg-color, #282828); }
.cp-device-bar { padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.03); display: flex; align-items: center; gap: 8px; }
.cp-device-model { width: 44px; height: 44px; background: #3d3d3d; display: flex; align-items: center; justify-content: center; border-radius: 2px; font-size: 11px; color: rgba(255,255,255,0.5); flex-shrink: 0; }
.cp-device-status { flex: 1; display: flex; align-items: center; gap: 0; flex-wrap: wrap; }
.cp-ds { display: flex; align-items: center; gap: 3px; }
.cp-ds i { font-style: normal; font-size: 10px; color: rgba(255,255,255,0.3); }
.cp-ds b { font-size: 12px; font-weight: 500; color: rgba(255,255,255,0.7); }
.cp-ds b.dim { color: rgba(255,255,255,0.25); }
.cp-ds-split { width: 1px; height: 10px; background: rgba(255,255,255,0.06); margin: 0 6px; }
.cp-ds-spacer { flex: 1; }

.cp-live { flex: 1; position: relative; background: rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; min-height: 200px; }
.cp-live-no-signal { display: flex; flex-direction: column; align-items: center; gap: 8px; color: rgba(255,255,255,0.12); font-size: 11px; }
.cp-live-share { position: absolute; top: 8px; right: 8px; width: 28px; height: 28px; background: var(--fh2-sub-primary-color, #3c3c3c); border-radius: 2px; display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.4); cursor: pointer; }
.cp-live-share:hover { background: var(--fh2-sub-primary-hover-color, #5d5f61); color: #fff; }

.cp-ctrl-row { display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-top: 1px solid rgba(255,255,255,0.03); }
.cp-ctrl-btn { flex: 1; height: 32px; border: none; border-radius: 2px; background: var(--fh2-sub-primary-color, #3c3c3c); color: #fff; font-size: 13px; cursor: pointer; }
.cp-ctrl-btn:hover { background: var(--fh2-sub-primary-hover-color, #5d5f61); }
.cp-ctrl-btn.primary { background: var(--fh2-primary-color, #2d8cf0); }
.cp-ctrl-btn.primary:hover { background: var(--fh2-primary-hover-color, #5cadff); }
.cp-ctrl-icon { width: 32px; height: 32px; border: none; background: var(--fh2-sub-primary-color, #3c3c3c); border-radius: 2px; cursor: pointer; padding: 0; display: flex; align-items: center; justify-content: flex-start; }
.cp-ctrl-icon:hover { background: var(--fh2-sub-primary-hover-color, #5d5f61); }
.cp-ctrl-icon-box { width: 24px; height: 24px; background: #717171; border-radius: 2px; display: flex; align-items: center; justify-content: center; }

/* RIGHT */
.cp-right { flex: 1; position: relative; }
.cp-instruments { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); z-index: 100; display: flex; align-items: center; gap: 24px; }
.cp-instr-val { font-size: 18px; font-weight: 700; color: rgba(255,255,255,0.85); }
.cp-instr-unit { font-size: 12px; color: rgba(255,255,255,0.4); margin-left: 2px; }
.cp-compass { font-size: 14px; font-weight: 700; color: rgba(255,255,255,0.5); }
.cp-mode { font-size: 10px; font-weight: 700; color: var(--fh2-primary-color, #2d8cf0); border: 1px solid rgba(255,255,255,0.06); border-radius: 2px; padding: 1px 6px; }

.cp-map-wrap { width: 100%; height: 100%; position: relative; }
.cp-cesium-map { width: 100%; height: 100%; }
.cp-map-ctrls { position: absolute; right: 12px; bottom: 50px; z-index: 100; display: flex; flex-direction: column; align-items: center; background: rgba(0,0,0,0.4); backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.04); border-radius: 4px; overflow: hidden; }
.cp-mc-btn { width: 28px; height: 24px; border: none; background: transparent; color: rgba(255,255,255,0.3); cursor: pointer; display: flex; align-items: center; justify-content: center; }
.cp-mc-btn:hover { background: rgba(45,140,240,0.06); color: var(--fh2-primary-color, #2d8cf0); }
.cp-mc-div { width: 16px; height: 1px; background: rgba(255,255,255,0.05); }
.cp-map-coords { position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); z-index: 100; display: flex; gap: 8px; padding: 2px 10px; background: rgba(0,0,0,0.4); backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.03); border-radius: 2px; font-size: 10px; font-family: 'SF Mono', 'Consolas', monospace; color: rgba(255,255,255,0.3); }
.cp-coord-s { opacity: 0.12; }
</style>
