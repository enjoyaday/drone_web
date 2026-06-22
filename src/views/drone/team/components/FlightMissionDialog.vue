<template>
  <el-dialog
    :model-value="visible"
    title="飞行任务列表"
    width="700px"
    class="mission-dialog"
    :close-on-click-modal="false"
    @update:model-value="$emit('close')"
  >
    <div class="mission-header">
      <span class="mission-dock-name">{{ dockName }}</span>
      <span class="mission-subtitle">今天飞行任务列表</span>
    </div>

    <el-table :data="missions" stripe style="width: 100%" empty-text="暂无飞行任务数据">
      <el-table-column prop="time" label="执行时间" width="180" />
      <el-table-column prop="name" label="计划名称" min-width="200" />
      <el-table-column prop="status" label="执行状态" width="120">
        <template #default="{ row }">
          <el-tag :type="row.status === '成功' ? 'success' : row.status === '失败' ? 'danger' : 'info'" size="small">
            {{ row.status }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="100">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="$emit('viewMission', row)">查看</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="mission-empty-hint">
      <span>今日无飞行任务，点击</span>
      <el-button link type="primary" size="small" @click="$emit('viewPlanLibrary')">计划库</el-button>
      <span>查看更多任务</span>
    </div>

    <template #footer>
      <el-button @click="$emit('close')">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
defineProps<{
  visible: boolean
  dockName?: string
  missions?: any[]
}>()

defineEmits<{
  close: []
  viewMission: [row: any]
  viewPlanLibrary: []
}>()
</script>

<style scoped>
.mission-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.mission-dock-name {
  font-size: 15px;
  font-weight: 600;
  color: rgba(255,255,255,0.9);
}

.mission-subtitle {
  font-size: 12px;
  color: rgba(255,255,255,0.4);
}

.mission-empty-hint {
  margin-top: 12px;
  text-align: center;
  font-size: 13px;
  color: rgba(255,255,255,0.4);
}
</style>
