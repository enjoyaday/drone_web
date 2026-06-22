<template>
  <div class="top-navbar">
    <div class="navbar-left">
      <div class="brand-area">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2d8cf0" stroke-width="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
        </svg>
        <span class="brand-text">司空 2</span>
      </div>
      <div class="breadcrumb">
        <span class="bc-sep">/</span>
        <span class="bc-item org" @click="$emit('nav', 'organization')">{{ orgName }}</span>
        <span class="bc-sep">/</span>
        <span class="bc-item project active">{{ projectName }}</span>
      </div>
    </div>

    <div class="navbar-center">
      <div class="global-search">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>
        </svg>
        <input v-model="search" class="search-inp" placeholder="搜索项目、设备、成员..." @keyup.enter="$emit('globalSearch', search)" />
        <kbd class="search-kbd">Ctrl+K</kbd>
      </div>
    </div>

    <div class="navbar-right">
      <button class="navbar-icon-btn" :class="{ 'has-unread': unreadCount > 0 }" @click="$emit('openMessages')" title="消息">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
        <span v-if="unreadCount" class="unread-dot">{{ unreadCount > 99 ? '99+' : unreadCount }}</span>
      </button>
      <button class="navbar-icon-btn" title="帮助" @click="$emit('help')">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      </button>
      <div class="user-area" @click="showUserMenu = !showUserMenu">
        <div class="user-avatar">{{ userInitial }}</div>
        <span class="user-name">{{ userName }}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
      <transition name="drop-fade">
        <div v-if="showUserMenu" class="user-dropdown" @click.stop>
          <div class="dropdown-item" @click="$emit('profile'); showUserMenu = false">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>
            <span>个人信息</span>
          </div>
          <div class="dropdown-item" @click="$emit('orgSettings'); showUserMenu = false">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            <span>组织设置</span>
          </div>
          <div class="dropdown-divider" />
          <div class="dropdown-item danger" @click="$emit('logout'); showUserMenu = false">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            <span>退出登录</span>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  projectName?: string; orgName?: string; userName?: string; unreadCount?: number
}>()

defineEmits<{
  nav: [id: string]; globalSearch: [text: string]; openMessages: []; help: []
  profile: []; orgSettings: []; logout: []
}>()

const search = ref('')
const showUserMenu = ref(false)
const userInitial = computed(() => (props.userName || 'U')[0].toUpperCase())
</script>

<style scoped>
.top-navbar {
  position: absolute; top: 0; left: 386px; right: 0; z-index: 150;
  display: flex; align-items: center; height: 56px; padding: 0 16px;
  background: rgba(10,14,26,0.92); backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.navbar-left { display: flex; align-items: center; gap: 12px; }
.brand-area { display: flex; align-items: center; gap: 8px; }
.brand-text { font-size: 16px; font-weight: 700; color: rgba(255,255,255,0.9); }
.breadcrumb { display: flex; align-items: center; gap: 4px; font-size: 12px; }
.bc-sep { color: rgba(255,255,255,0.15); margin: 0 2px; }
.bc-item { color: rgba(255,255,255,0.45); cursor: pointer; }
.bc-item:hover { color: rgba(255,255,255,0.7); }
.bc-item.active { color: rgba(255,255,255,0.8); font-weight: 500; cursor: default; }
.navbar-center { flex: 1; display: flex; justify-content: center; }
.global-search {
  display: flex; align-items: center; gap: 8px;
  width: 360px; padding: 6px 12px;
  background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06);
  border-radius: 6px; transition: all 0.2s;
}
.global-search:focus-within { background: rgba(255,255,255,0.06); border-color: rgba(45,140,240,0.3); }
.global-search svg { opacity: 0.25; flex-shrink: 0; }
.search-inp {
  flex: 1; border: none; background: transparent;
  color: rgba(255,255,255,0.7); font-size: 12px; outline: none; font-family: inherit;
}
.search-inp::placeholder { color: rgba(255,255,255,0.2); }
.search-kbd {
  padding: 1px 6px; font-size: 10px;
  background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08);
  border-radius: 3px; color: rgba(255,255,255,0.2); font-family: 'SF Mono', monospace;
}
.navbar-right { display: flex; align-items: center; gap: 6px; }
.navbar-icon-btn {
  display: flex; align-items: center; justify-content: center;
  width: 34px; height: 34px; border: none; background: transparent;
  color: rgba(255,255,255,0.35); cursor: pointer; border-radius: 6px;
  position: relative; transition: all 0.15s;
}
.navbar-icon-btn:hover { background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.6); }
.navbar-icon-btn.has-unread { color: rgba(255,255,255,0.5); }
.unread-dot {
  position: absolute; top: 4px; right: 4px;
  min-width: 16px; height: 14px; padding: 0 4px;
  background: #FF3D00; border-radius: 7px; font-size: 10px; color: #fff; line-height: 14px; text-align: center;
}
.user-area {
  display: flex; align-items: center; gap: 6px;
  padding: 4px 8px 4px 4px; border-radius: 6px; cursor: pointer;
  transition: all 0.15s; margin-left: 8px; position: relative;
}
.user-area:hover { background: rgba(255,255,255,0.04); }
.user-avatar {
  width: 28px; height: 28px; border-radius: 50%;
  background: linear-gradient(135deg, #2d8cf0, #0077B6);
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; color: #fff;
}
.user-name { font-size: 13px; color: rgba(255,255,255,0.6); }
.user-dropdown {
  position: absolute; top: 100%; right: 16px; z-index: 200;
  min-width: 180px; background: #1A1D2E;
  border: 1px solid rgba(255,255,255,0.08); border-radius: 8px;
  padding: 4px; box-shadow: 0 8px 32px rgba(0,0,0,0.4); margin-top: 8px;
}
.dropdown-item {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 12px; border-radius: 6px; cursor: pointer;
  font-size: 13px; color: rgba(255,255,255,0.6); transition: all 0.1s;
}
.dropdown-item:hover { background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.85); }
.dropdown-item.danger:hover { background: rgba(255,61,0,0.1); color: #FF6B4A; }
.dropdown-divider { height: 1px; background: rgba(255,255,255,0.06); margin: 4px 8px; }
.drop-fade-enter-active, .drop-fade-leave-active { transition: all 0.15s; }
.drop-fade-enter-from, .drop-fade-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
