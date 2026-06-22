<template>
  <transition name="fade">
    <div v-if="visible" class="overlay" @click.self="$emit('close')">
      <div class="dialog large">
        <div class="dialog-header">
          <span class="dialog-title">多路直播</span>
          <button class="dialog-close" @click="$emit('close')">✕</button>
        </div>
        <div class="dialog-body">
          <div class="layout-selector">
            <span class="form-label">画面布局</span>
            <div class="layout-options">
              <button v-for="ly in layouts" :key="ly.value" class="layout-btn" :class="{ active: layout === ly.value }" @click="layout = ly.value">
                <svg width="24" height="18" viewBox="0 0 24 18"><rect x="0.5" y="0.5" width="23" height="17" rx="2" fill="none" stroke="currentColor" opacity="0.3"/></svg>
                <span>{{ ly.label }}</span>
              </button>
            </div>
          </div>
          <div class="stream-grid" :class="'layout-' + layout">
            <div v-for="i in streamCount" :key="i" class="stream-cell" :class="{ active: activeStream === i }">
              <div class="stream-placeholder">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="2" y="4" width="20" height="14" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M8 22h8M12 18v4"/></svg>
                <span>设备 {{ i }}</span>
                <span class="stream-status offline">离线</span>
              </div>
              <div class="stream-controls">
                <select v-model="streamSources[i-1]" class="source-select">
                  <option value="">选择设备源</option>
                  <option v-for="d in devices" :key="d.id" :value="d.id">{{ d.name }} ({{ d.sn }})</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div class="dialog-footer">
          <div class="footer-left">
            <span class="quality-label">画质</span>
            <select v-model="quality" class="quality-select"><option value="auto">自动</option><option value="hd">高清</option><option value="sd">标清</option></select>
          </div>
          <div class="footer-right">
            <button class="btn secondary" @click="$emit('close')">关闭</button>
            <button class="btn primary" @click="startStream">开始直播</button>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

defineProps<{ visible: boolean }>()
defineEmits<{ close: [] }>()

const layout = ref('2x2')
const layouts = [{ value: '1', label: '单路' }, { value: '2x2', label: '四路' }, { value: '3x3', label: '九路' }]
const activeStream = ref(1)
const quality = ref('auto')
const streamSources = ref<string[]>(['1', '', '', '', '', '', '', '', ''])
const devices = [{ id: '1', name: 'a', sn: 'DOCK-001' }, { id: '2', name: 'b', sn: 'DOCK-002' }]
const streamCount = computed(() => layout.value === '1' ? 1 : layout.value === '2x2' ? 4 : 9)
function startStream() { ElMessage.success('直播已开始') }
</script>

<style scoped>
.overlay { position: fixed; top: 0; left: 0; z-index: 5000; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }
.dialog { background: #1A1D2E; border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; display: flex; flex-direction: column; overflow: hidden; max-height: 85vh; }
.dialog.large { width: 720px; }
.dialog-header { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.06); }
.dialog-title { font-size: 15px; font-weight: 600; color: rgba(255,255,255,0.9); }
.dialog-close { width: 24px; height: 24px; border: none; background: transparent; color: rgba(255,255,255,0.3); cursor: pointer; border-radius: 4px; font-size: 14px; display: flex; align-items: center; justify-content: center; }
.dialog-close:hover { background: rgba(255,255,255,0.06); color: #fff; }
.dialog-body { flex: 1; padding: 20px; overflow-y: auto; }
.dialog-footer { display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; border-top: 1px solid rgba(255,255,255,0.06); }
.form-label { display: block; font-size: 13px; color: rgba(255,255,255,0.55); margin-bottom: 10px; }
.layout-selector { margin-bottom: 20px; }
.layout-options { display: flex; gap: 8px; }
.layout-btn { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 16px; border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; background: transparent; color: rgba(255,255,255,0.4); font-size: 11px; cursor: pointer; transition: all 0.15s; }
.layout-btn:hover { border-color: rgba(255,255,255,0.15); color: rgba(255,255,255,0.6); }
.layout-btn.active { border-color: #2d8cf0; color: #2d8cf0; background: rgba(45,140,240,0.06); }
.stream-grid { display: grid; gap: 8px; }
.stream-grid.layout-1 { grid-template-columns: 1fr; }
.stream-grid.layout-2x2 { grid-template-columns: 1fr 1fr; }
.stream-grid.layout-3x3 { grid-template-columns: 1fr 1fr 1fr; }
.stream-cell { border: 1px solid rgba(255,255,255,0.06); border-radius: 6px; overflow: hidden; }
.stream-cell.active { border-color: #2d8cf0; }
.stream-placeholder { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 20px 10px; background: rgba(0,0,0,0.3); color: rgba(255,255,255,0.3); font-size: 12px; min-height: 100px; }
.stream-status.offline { font-size: 10px; color: rgba(255,61,0,0.6); }
.stream-controls { padding: 6px 8px; background: rgba(255,255,255,0.02); }
.source-select { width: 100%; padding: 4px 6px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 3px; color: rgba(255,255,255,0.5); font-size: 11px; outline: none; }
.source-select:focus { border-color: rgba(45,140,240,0.3); }
.footer-left { display: flex; align-items: center; gap: 8px; }
.quality-label { font-size: 12px; color: rgba(255,255,255,0.4); }
.quality-select { padding: 4px 8px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 3px; color: rgba(255,255,255,0.6); font-size: 12px; outline: none; }
.footer-right { display: flex; gap: 8px; }
.btn { padding: 7px 20px; border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; background: transparent; color: rgba(255,255,255,0.6); cursor: pointer; font-size: 13px; transition: all 0.15s; }
.btn:hover { background: rgba(255,255,255,0.05); }
.btn.primary { background: #2d8cf0; border-color: #2d8cf0; color: #fff; }
.btn.primary:hover { background: #5cadff; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
