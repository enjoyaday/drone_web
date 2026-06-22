<template>
  <transition name="ctx-fade">
    <div v-if="visible" class="context-menu" :style="{ left: x + 'px', top: y + 'px' }" @click.stop @contextmenu.prevent>
      <div class="ctx-item" v-for="item in filteredItems" :key="item.key" @click="onClick(item.key)">
        <span>{{ item.label }}</span>
        <span v-if="item.shortcut" class="ctx-shortcut">{{ item.shortcut }}</span>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ visible: boolean; x: number; y: number; mode?: 'map' | 'device' }>()
const emit = defineEmits<{ close: []; action: [key: string] }>()

const items = [
  { key: 'flyTo', label: '飞向此处', showIn: ['map'] },
  { key: 'returnAll', label: '全部返航', showIn: ['device'] },
  { key: 'addWaypoint', label: '添加航点', showIn: ['map'] },
  { key: 'measure', label: '测量距离', showIn: ['map'] },
  { key: 'measureArea', label: '测量面积', showIn: ['map'] },
  { key: 'addMarker', label: '添加标记', showIn: ['map'] },
  { key: 'centerMap', label: '以此为中心', showIn: ['map', 'device'] },
  { key: 'deviceDetail', label: '设备详情', showIn: ['device'] },
  { key: 'cockpit', label: '远程驾驶舱', showIn: ['device'] },
]
const filteredItems = computed(() => items.filter(i => i.showIn.includes(props.mode || 'map')))
function onClick(key: string) { emit('action', key); emit('close') }
</script>

<style scoped>
.context-menu {
  position: fixed; z-index: 6000;
  min-width: 160px; background: #1A1D2E;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 8px; padding: 4px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  backdrop-filter: blur(8px);
}
.ctx-item {
  display: flex; align-items: center; gap: 8px;
  padding: 7px 12px; border-radius: 5px; cursor: pointer;
  font-size: 12px; color: rgba(255,255,255,0.6);
  transition: all 0.1s;
}
.ctx-item:hover { background: rgba(45,140,240,0.08); color: rgba(255,255,255,0.85); }
.ctx-shortcut { margin-left: auto; font-size: 10px; color: rgba(255,255,255,0.2); font-family: 'SF Mono', monospace; }
.ctx-fade-enter-active, .ctx-fade-leave-active { transition: all 0.12s; }
.ctx-fade-enter-from, .ctx-fade-leave-to { opacity: 0; transform: scale(0.95); }
</style>
