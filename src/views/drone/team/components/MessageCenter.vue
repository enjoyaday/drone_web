<template>
  <transition name="slide-right">
    <div v-if="visible" class="msg-overlay" @click.self="$emit('close')">
      <div class="msg-drawer">
        <div class="msg-header">
          <div class="msg-header-left">
            <span class="msg-title">消息通知</span>
            <button class="msg-dnd" :class="{ active: dnd }" @click="dnd = !dnd">消息免打扰</button>
          </div>
          <div class="msg-header-right">
            <button class="msg-read-all" @click="markAllRead">全部已读</button>
            <button class="msg-close" @click="$emit('close')">✕</button>
          </div>
        </div>

        <div class="msg-tabs">
          <button class="msg-tab" :class="{ active: tab === 'unread' }" @click="tab = 'unread'">未读({{ unread.length }})</button>
          <button class="msg-tab" :class="{ active: tab === 'read' }" @click="tab = 'read'">已读消息</button>
        </div>

        <div class="msg-body">
          <template v-if="tab === 'unread'">
            <div v-for="msg in unread" :key="msg.id" class="msg-item" :class="{ urgent: msg.urgent }">
              <div class="msg-time">{{ msg.time }}</div>
              <div class="msg-subject">{{ msg.subject }}</div>
              <div class="msg-text">{{ msg.text }}</div>
            </div>
            <div v-if="unread.length === 0" class="msg-empty">暂无消息通知</div>
          </template>
          <template v-else>
            <div v-for="msg in read" :key="msg.id" class="msg-item read">
              <div class="msg-time">{{ msg.time }}</div>
              <div class="msg-subject">{{ msg.subject }}</div>
              <div class="msg-text">{{ msg.text }}</div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ visible: boolean }>()
defineEmits<{ close: [] }>()

const dnd = ref(false)
const tab = ref('unread')

const unread = ref([
  { id: 1, time: '3天前', subject: '【2026-05-28】大疆司空 2 平台 AGL 高程数据显示异常', text: '故障时间：2026.05.28日00:00分 ~ 至今', urgent: true },
  { id: 2, time: '3天前', subject: '【2026-05-28】已修复：大疆司空 2 平台 AGL 高程数据显示异常', text: '故障问题已完成修复，现在您可恢复大疆司空 2 平台的正常使用。', urgent: false },
])

const read = ref([] as any[])

function markAllRead() {
  read.value = [...read.value, ...unread.value]
  unread.value = []
}
</script>

<style scoped>
.msg-overlay {
  position: fixed; top: 0; left: 0; z-index: 4000;
  width: 100vw; height: 100vh;
  background: rgba(0,0,0,0.3);
}

.msg-drawer {
  position: absolute; left: 0; top: 0;
  width: 420px; height: 100%;
  background: #1A1D2E; border-right: 1px solid rgba(255,255,255,0.08);
  display: flex; flex-direction: column;
}

.msg-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.06);
}

.msg-header-left { display: flex; align-items: center; gap: 12px; }

.msg-title { font-size: 16px; font-weight: 600; color: rgba(255,255,255,0.9); }

.msg-dnd {
  padding: 3px 10px; border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px; background: transparent;
  color: rgba(255,255,255,0.4); font-size: 11px; cursor: pointer;
}

.msg-dnd.active { border-color: #2d8cf0; color: #2d8cf0; }

.msg-header-right { display: flex; align-items: center; gap: 8px; }

.msg-read-all {
  padding: 4px 12px; border: none; background: transparent;
  color: #2d8cf0; font-size: 12px; cursor: pointer;
}

.msg-close {
  width: 24px; height: 24px; border: none; background: transparent;
  color: rgba(255,255,255,0.3); cursor: pointer; font-size: 14px;
  border-radius: 4px;
}

.msg-close:hover { background: rgba(255,255,255,0.06); color: #fff; }

.msg-tabs {
  display: flex; border-bottom: 1px solid rgba(255,255,255,0.06);
}

.msg-tab {
  flex: 1; padding: 10px; border: none; background: transparent;
  color: rgba(255,255,255,0.4); font-size: 13px; cursor: pointer;
  border-bottom: 2px solid transparent; transition: all 0.15s;
}

.msg-tab.active { color: #2d8cf0; border-bottom-color: #2d8cf0; }

.msg-body { flex: 1; overflow-y: auto; padding: 12px; }

.msg-item {
  padding: 12px; border-radius: 6px;
  border: 1px solid rgba(255,255,255,0.04); margin-bottom: 8px;
  background: rgba(255,255,255,0.02);
}

.msg-item.urgent { border-left: 3px solid #FF3D00; }
.msg-item.read { opacity: 0.6; }

.msg-time { font-size: 11px; color: rgba(255,255,255,0.25); margin-bottom: 6px; }

.msg-subject {
  font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.85);
  margin-bottom: 4px;
}

.msg-text { font-size: 12px; color: rgba(255,255,255,0.5); line-height: 1.5; }

.msg-empty {
  text-align: center; padding: 40px; color: rgba(255,255,255,0.2); font-size: 13px;
}

.slide-right-enter-active, .slide-right-leave-active { transition: all 0.25s; }
.slide-right-enter-from, .slide-right-leave-to { transform: translateX(-100%); opacity: 0; }
</style>
