<template>
  <!-- 操作提示?按钮 -->
  <button class="tips-btn" @click="$emit('openTips')" title="操作提示">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  </button>

  <!-- 多路直播 / 直播分享 -->
  <div class="live-buttons">
    <button class="live-btn" @click="$emit('multiStream')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <rect x="2" y="4" width="20" height="14" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M8 22h8M12 18v4"/>
      </svg>
      <span>多路直播</span>
    </button>
    <button class="live-btn" @click="$emit('shareLive')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M15.5 6.5l-7.5 4.5M15.5 17.5l-7.5-4.5"/>
      </svg>
      <span>直播分享</span>
    </button>
  </div>

  <!-- 右侧控制组 -->
  <div class="right-controls">
    <div class="ctrl-block">
      <button class="ctrl-btn" @click="$emit('zoomIn')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </button>
      <div class="ctrl-divider" />
      <button class="ctrl-btn" @click="$emit('zoomOut')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </button>
    </div>

    <div class="ctrl-block ctrl-block--circle" @click="$emit('resetView')">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="0.8" opacity="0.4"/>
        <polygon points="12,4 13.5,10.5 12,12 10.5,10.5" fill="#2d8cf0"/>
        <polygon points="12,20 10.5,13.5 12,12 13.5,13.5" fill="rgba(255,255,255,0.15)"/>
        <text x="12" y="8" text-anchor="middle" fill="rgba(255,255,255,0.5)" font-size="3.5" font-weight="700">N</text>
      </svg>
    </div>

    <div class="ctrl-block" @click="$emit('toggle3D')">
      <button class="ctrl-btn dim-btn" :class="{ active: is3D }">
        <span>{{ is3D ? '3D' : '2D' }}</span>
      </button>
    </div>

    <div class="ctrl-block ctrl-block--info">
      <span class="zoom-val">{{ zoomLevel }}</span>
      <div class="ctrl-divider" />
      <span class="dist-val">{{ distance }}</span>
    </div>
  </div>

  <!-- 底部坐标栏 -->
  <div class="coord-bar">
    <span class="coord-item">ASL: {{ asl }}</span>
    <span class="coord-sep" />
    <span class="coord-item">HAE: {{ hae }}</span>
    <span class="coord-sep" />
    <span class="coord-item">{{ wgs84 }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  is3D?: boolean; asl?: string; hae?: string; wgs84?: string
  zoomLevel?: string; distance?: string
}>()

defineEmits<{
  zoomIn: []; zoomOut: []; resetView: []; toggle3D: []
  multiStream: []; shareLive: []; openTips: []
}>()
</script>

<style scoped>
/* ====== 操作提示按钮 ====== */
.tips-btn {
  position: absolute;
  top: 56px;
  right: 10px;
  z-index: 110;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: rgba(10,14,26,0.6);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 6px;
  color: rgba(255,255,255,0.4);
  cursor: pointer;
  transition: all 0.15s;
}

.tips-btn:hover { background: rgba(45,140,240,0.1); color: #2d8cf0; }

/* ====== 直播按钮 ====== */
.live-buttons {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 110;
  display: flex;
  gap: 8px;
}

.live-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: rgba(10,14,26,0.75);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 6px;
  color: rgba(255,255,255,0.6);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.live-btn:hover { background: rgba(45,140,240,0.12); border-color: rgba(45,140,240,0.3); color: #2d8cf0; }

/* ====== 右侧控制组 ====== */
.right-controls {
  position: absolute;
  right: 10px;
  bottom: 60px;
  z-index: 110;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.ctrl-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(10,14,26,0.7);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 6px;
  overflow: hidden;
}

.ctrl-block--circle { border-radius: 50%; width: 36px; height: 36px; cursor: pointer; }
.ctrl-block--circle:hover { background: rgba(45,140,240,0.08); }

.ctrl-block--info {
  flex-direction: row;
  padding: 3px 8px;
  gap: 4px;
  font-family: 'SF Mono', monospace;
  font-size: 11px;
}

.ctrl-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 26px;
  border: none;
  background: transparent;
  color: rgba(255,255,255,0.45);
  cursor: pointer;
  transition: all 0.15s;
}

.ctrl-btn:hover { background: rgba(45,140,240,0.08); color: #2d8cf0; }

.dim-btn { height: 24px; font-weight: 700; font-size: 11px; }
.dim-btn.active { color: #2d8cf0; }

.ctrl-divider { width: 18px; height: 1px; background: rgba(255,255,255,0.05); }

.zoom-val { color: rgba(255,255,255,0.45); }
.dist-val { color: rgba(255,255,255,0.3); }

/* ====== 底部坐标栏 ====== */
.coord-bar {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 110;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 12px;
  background: rgba(10,14,26,0.65);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 4px;
  font-size: 11px;
  font-family: 'SF Mono', monospace;
}

.coord-item { color: rgba(255,255,255,0.5); }
.coord-sep { width: 1px; height: 10px; background: rgba(255,255,255,0.1); }
</style>
