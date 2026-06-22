<template>
  <el-dialog v-model="localVisible" title="编辑项目呼号" width="380px" class="dark-dialog" :close-on-click-modal="false">
    <div class="edit-form">
      <label class="edit-label">项目呼号</label>
      <el-input v-model="callsign" size="large" placeholder="输入项目呼号" maxlength="20" />
    </div>
    <template #footer>
      <el-button @click="localVisible = false">取消</el-button>
      <el-button type="primary" @click="save">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps<{ visible: boolean; value?: string }>()
const emit = defineEmits<{ close: []; save: [value: string] }>()

const localVisible = ref(props.visible)
const callsign = ref(props.value || '')

watch(() => props.visible, v => localVisible.value = v)
watch(() => localVisible.value, v => { if (!v) emit('close') })
watch(() => props.value, v => callsign.value = v || '')

function save() {
  if (!callsign.value.trim()) {
    ElMessage.warning('请输入项目呼号')
    return
  }
  emit('save', callsign.value)
  localVisible.value = false
}
</script>

<style scoped>
.edit-form { padding: 8px 0; }
.edit-label {
  display: block;
  font-size: 13px;
  color: rgba(255,255,255,0.6);
  margin-bottom: 8px;
}
</style>
