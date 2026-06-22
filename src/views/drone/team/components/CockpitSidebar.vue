<template>
  <div class="sidebar-panel">
    <!-- 标题 -->
    <div class="panel-title">text</div>

    <!-- 搜索栏 -->
    <div class="panel-search">
      <div class="search-box">
        <svg class="search-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>
        </svg>
        <input v-model="searchText" class="search-input" placeholder="搜索机场名称或 SN" @input="$emit('search', searchText)" />
      </div>
    </div>

    <!-- 机场 -->
    <div class="collapse-section" :class="{ active: sections.airport }">
      <div class="collapse-header" @click="sections.airport = !sections.airport">
        <span class="collapse-arrow">{{ sections.airport ? '▼' : '▶' }}</span>
        <span class="collapse-label">机场</span>
        <el-tooltip content="项目设备调度：通过地图右键菜单可进行项目设备调度操作，如选择设备飞向、全部返航。设备添加：需在设备管理中配置设备的所属项目" placement="right" trigger="click" :hide-after="5000">
          <span class="collapse-info" @click.stop>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
          </span>
        </el-tooltip>
      </div>
      <div v-show="sections.airport" class="collapse-body">
        <template v-for="dock in docks" :key="dock.id">
          <DockCard
            v-if="selectedDockId !== dock.id"
            :dock="dock"
            @click="$emit('selectDock', dock)"
            @mission-click="(d) => $emit('missionClick', d)"
            @device-status="(d) => $emit('deviceStatus', d)"
            @cockpit="(d) => $emit('cockpit', d)"
            @device-info="(d) => $emit('deviceInfo', d)"
          />
          <DeviceInfoPanel
            v-if="selectedDockId === dock.id"
            :visible="true"
            @close="$emit('closeDeviceInfo')"
            @info-detail="$emit('info', 'detail')"
          />
        </template>
        <div v-if="docks.length === 0" class="empty-hint">暂无机场设备</div>
      </div>
    </div>

    <!-- 在线设备 -->
    <div class="collapse-section">
      <div class="collapse-header" @click="sections.online = !sections.online">
        <span class="collapse-arrow">{{ sections.online ? '▼' : '▶' }}</span>
        <span class="collapse-label">在线设备</span>
        <el-tooltip content="行业无人机绑定：DJI 行业手飞无人机可在项目设置添加设备，或用 pilot 2 绑定设备至该组织。直播设备推流上云：DJI Dock 2 及 DJI FlyCarts 30 等机场设备可在司空 2 上直接推流直播" placement="right" trigger="click" :hide-after="5000">
          <span class="collapse-info" @click.stop>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
          </span>
        </el-tooltip>
      </div>
      <div v-show="sections.online" class="collapse-body">
        <div class="callsign-row">
          <span class="callsign-lbl">我的项目呼号</span>
          <div class="callsign-val" @click="$emit('editCallsign')">
            <span class="callsign-text">{{ projectCallsign || '—' }}</span>
            <svg class="callsign-edit" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- 独立人员 -->
    <div class="collapse-section" :class="{ active: sections.people }">
      <div class="collapse-header" @click="sections.people = !sections.people">
        <span class="collapse-arrow">{{ sections.people ? '▼' : '▶' }}</span>
        <span class="collapse-label">独立人员</span>
        <el-tooltip content="独立人员包含：电脑端访问的成员。遥控器登录但未连接飞行器的成员" placement="right" trigger="click" :hide-after="5000">
          <span class="collapse-info" @click.stop>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
          </span>
        </el-tooltip>
      </div>
      <div v-show="sections.people" class="collapse-body">
        <div class="person-item" v-for="name in userTags" :key="name">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>
          </svg>
          <span>{{ name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import DockCard from './DockCard.vue'
import DeviceInfoPanel from './DeviceInfoPanel.vue'
import type { DockInfo } from './DockCard.vue'

defineProps<{
  docks: DockInfo[]
  selectedDockId?: string
  projectCallsign?: string
  userTags?: string[]
}>()

defineEmits<{
  search: [text: string]
  selectDock: [dock: DockInfo]
  missionClick: [dock: DockInfo]
  deviceStatus: [dock: DockInfo]
  cockpit: [dock: DockInfo]
  deviceInfo: [dock: DockInfo]
  info: [section: string]
  editCallsign: []
  closeDeviceInfo: []
}>()

const searchText = ref('')
const sections = reactive({ airport: true, online: false, people: true })
</script>

<style scoped>
.sidebar-panel {
  width: 322px;
  min-width: 322px;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: rgba(10,14,26,0.95);
  color: rgba(255,255,255,0.75);
  font-size: 13px;
  overflow: hidden;
}

.panel-title {
  height: 56px;
  min-height: 56px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  font-size: 12px;
  color: rgba(255,255,255,0.3);
  border-bottom: 1px solid rgba(255,255,255,0.04);
}

/* ====== 搜索 ====== */
.panel-search {
  padding: 8px 12px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
}

.search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 4px;
}

.search-box:focus-within { border-color: rgba(45,140,240,0.4); }

.search-svg { opacity: 0.3; flex-shrink: 0; }

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  color: rgba(255,255,255,0.7);
  font-size: 12px;
  font-family: inherit;
}

.search-input::placeholder { color: rgba(255,255,255,0.2); }

/* ====== 折叠面板 ====== */
.collapse-section { border-bottom: 1px solid rgba(255,255,255,0.04); }

.collapse-header {
  display: flex;
  align-items: center;
  padding: 10px 16px 10px 12px;
  cursor: pointer;
  user-select: none;
  gap: 6px;
}

.collapse-header:hover { background: rgba(255,255,255,0.02); }

.collapse-arrow { font-size: 10px; color: rgba(255,255,255,0.3); width: 12px; }

.collapse-label { flex: 1; font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.85); }

.collapse-info {
  display: flex;
  opacity: 0.25;
  cursor: pointer;
}

.collapse-info:hover { opacity: 0.5; }

/* ====== 呼号 ====== */
.callsign-row {
  display: flex;
  align-items: center;
  padding: 8px 16px 8px 12px;
  gap: 8px;
  font-size: 12px;
}

.callsign-lbl { color: rgba(255,255,255,0.35); white-space: nowrap; }

.callsign-val {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

.callsign-text { color: rgba(255,255,255,0.7); font-weight: 500; }

.callsign-edit { opacity: 0.3; }
.callsign-val:hover .callsign-edit { opacity: 0.6; }

/* ====== 人员 ====== */
.person-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px 6px 12px;
  font-size: 12px;
  color: rgba(255,255,255,0.6);
}

.person-item svg { opacity: 0.4; flex-shrink: 0; }

.empty-hint { padding: 12px 16px; color: rgba(255,255,255,0.15); font-size: 11px; text-align: center; }
</style>
