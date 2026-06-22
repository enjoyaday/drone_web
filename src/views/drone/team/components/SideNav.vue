<template>
  <nav class="side-nav">
    <!-- 顶部图标组 -->
    <div class="nav-top">
      <button v-for="item in topItems" :key="item.id"
        class="nav-icon"
        :class="{ active: activeNav === item.id }"
        :title="item.label"
        @click="$emit('navigate', item.id)">
        <el-icon :size="22"><component :is="item.icon" /></el-icon>
      </button>
    </div>

    <!-- 分隔线 -->
    <div class="nav-divider" />

    <!-- 中部图标组 -->
    <div class="nav-middle">
      <button v-for="item in middleItems" :key="item.id"
        class="nav-icon"
        :class="{ active: activeNav === item.id }"
        :title="item.label"
        @click="$emit('navigate', item.id)">
        <el-icon :size="22"><component :is="item.icon" /></el-icon>
      </button>
    </div>

    <!-- 分隔线 -->
    <div class="nav-divider" />

    <!-- 底部图标组 -->
    <div class="nav-bottom">
      <button v-for="item in bottomItems" :key="item.id"
        class="nav-icon"
        :class="{ active: activeNav === item.id }"
        :title="item.label"
        @click="$emit('navigate', item.id)">
        <el-icon :size="22"><component :is="item.icon" /></el-icon>
      </button>
      <!-- 消息中心 -->
      <div class="nav-msg" @click="$emit('openMessage')" title="消息中心">
        <el-badge :value="unreadCount" :hidden="!unreadCount" class="msg-badge">
          <el-icon :size="20"><ChatDotRound /></el-icon>
        </el-badge>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import {
  HomeFilled, FolderOpened, Picture, Monitor, UserFilled,
  Connection, DataBoard, TrendCharts, Setting, ChatDotRound,
  Grid
} from '@element-plus/icons-vue'

defineProps<{
  activeNav: string
  unreadCount?: number
}>()

defineEmits<{
  navigate: [id: string]
  openMessage: []
}>()

const topItems = [
  { id: 'home', icon: HomeFilled, label: '首页' },
  { id: 'project', icon: FolderOpened, label: '项目' },
  { id: 'media', icon: Picture, label: '媒体' },
  { id: 'device', icon: Monitor, label: '设备' },
  { id: 'team', icon: UserFilled, label: '团队' },
  { id: 'wayline', icon: Connection, label: '航线' },
]

const middleItems = [
  { id: 'data', icon: DataBoard, label: '数据' },
  { id: 'algorithm', icon: TrendCharts, label: '算法' },
  { id: 'tools', icon: Grid, label: '工具' },
]

const bottomItems = [
  { id: 'settings', icon: Setting, label: '设置' },
]
</script>

<style scoped>
.side-nav {
  width: 64px;
  min-width: 64px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(12, 16, 28, 0.98);
  border-right: 1px solid rgba(255, 255, 255, 0.05);
  padding: 8px 0;
  z-index: 100;
}

.nav-top,
.nav-middle,
.nav-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.nav-middle {
  flex: 1;
}

.nav-divider {
  width: 20px;
  height: 1px;
  background: rgba(255, 255, 255, 0.08);
  margin: 6px 0;
}

.nav-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.25);
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.15s;
}

.nav-icon:hover {
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.5);
}

.nav-icon.active {
  color: #2d8cf0;
  background: rgba(0, 180, 216, 0.1);
}

.nav-msg {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 32px;
  color: rgba(255, 255, 255, 0.25);
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.15s;
  margin-top: 4px;
}

.nav-msg:hover {
  color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.04);
}

.msg-badge :deep(.el-badge__content) {
  background: #FF3D00;
  border: none;
  font-size: 10px;
  height: 16px;
  line-height: 16px;
  padding: 0 4px;
}
</style>
