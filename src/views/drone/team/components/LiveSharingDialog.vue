<template>
  <transition name="fade">
    <div v-if="visible" class="overlay" @click.self="$emit('close')">
      <div class="dialog">
        <div class="dialog-header">
          <span class="dialog-title">直播分享</span>
          <button class="dialog-close" @click="$emit('close')">✕</button>
        </div>
        <div class="dialog-body">
          <div class="form-group">
            <label class="form-label">分享方式</label>
            <div class="radio-group">
              <label class="radio-item" v-for="opt in shareMethods" :key="opt.value">
                <input type="radio" v-model="shareMethod" :value="opt.value" />
                <span class="radio-custom" /><span>{{ opt.label }}</span>
              </label>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">选择设备</label>
            <div class="device-checkboxes">
              <label class="checkbox-item" v-for="dev in devices" :key="dev.id">
                <input type="checkbox" v-model="dev.checked" />
                <span class="checkbox-custom" />
                <span class="device-name">{{ dev.name }}</span>
                <span class="device-sn">{{ dev.sn }}</span>
              </label>
            </div>
          </div>
          <div class="share-link-box" v-if="generatedLink">
            <label class="form-label">分享链接</label>
            <div class="link-row">
              <input :value="generatedLink" readonly class="link-input" ref="linkRef" />
              <button class="copy-btn" @click="copyLink">复制</button>
            </div>
            <p class="link-hint">链接有效期 24 小时，过期后需重新生成</p>
          </div>
        </div>
        <div class="dialog-footer">
          <button class="btn secondary" @click="$emit('close')">取消</button>
          <button class="btn primary" @click="generateLink">{{ generatedLink ? '重新生成' : '生成分享链接' }}</button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

defineProps<{ visible: boolean }>()
defineEmits<{ close: [] }>()

const shareMethod = ref('link')
const shareMethods = [{ value: 'link', label: '链接分享' }, { value: 'code', label: '二维码分享' }]
const devices = ref([{ id: '1', name: 'a', sn: 'DOCK-001', checked: true }, { id: '2', name: 'b', sn: 'DOCK-002', checked: false }])
const generatedLink = ref('')
const linkRef = ref<HTMLInputElement>()

function generateLink() {
  const checked = devices.value.filter(d => d.checked).map(d => d.name).join(',')
  if (!checked) { ElMessage.warning('请至少选择一台设备'); return }
  generatedLink.value = `https://fh.dji.com/live/share?token=${Math.random().toString(36).substring(2, 15)}&devices=${encodeURIComponent(checked)}`
}
async function copyLink() {
  try { await navigator.clipboard.writeText(generatedLink.value); ElMessage.success('链接已复制') }
  catch { linkRef.value?.select(); document.execCommand('copy'); ElMessage.success('链接已复制') }
}
</script>

<style scoped>
.overlay { position: fixed; top: 0; left: 0; z-index: 5000; width: 100vw; height: 100vh; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; }
.dialog { width: 480px; max-height: 80vh; background: #1A1D2E; border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; display: flex; flex-direction: column; overflow: hidden; }
.dialog-header { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.06); }
.dialog-title { font-size: 15px; font-weight: 600; color: rgba(255,255,255,0.9); }
.dialog-close { width: 24px; height: 24px; border: none; background: transparent; color: rgba(255,255,255,0.3); cursor: pointer; border-radius: 4px; font-size: 14px; display: flex; align-items: center; justify-content: center; }
.dialog-close:hover { background: rgba(255,255,255,0.06); color: #fff; }
.dialog-body { flex: 1; padding: 20px; overflow-y: auto; }
.dialog-footer { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 20px; border-top: 1px solid rgba(255,255,255,0.06); }
.form-group { margin-bottom: 20px; }
.form-label { display: block; font-size: 13px; color: rgba(255,255,255,0.55); margin-bottom: 10px; }
.radio-group { display: flex; gap: 20px; }
.radio-item { display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 13px; color: rgba(255,255,255,0.7); }
.radio-item input { display: none; }
.radio-custom { width: 16px; height: 16px; border: 1.5px solid rgba(255,255,255,0.2); border-radius: 50%; transition: all 0.15s; }
.radio-item input:checked + .radio-custom { border-color: #2d8cf0; }
.radio-item input:checked + .radio-custom::after { content: ''; display: block; width: 8px; height: 8px; background: #2d8cf0; border-radius: 50%; margin: 3px; }
.device-checkboxes { display: flex; flex-direction: column; gap: 8px; }
.checkbox-item { display: flex; align-items: center; gap: 10px; padding: 8px 12px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04); border-radius: 6px; cursor: pointer; }
.checkbox-item:hover { background: rgba(255,255,255,0.04); }
.checkbox-item input { display: none; }
.checkbox-custom { width: 16px; height: 16px; border: 1.5px solid rgba(255,255,255,0.2); border-radius: 3px; flex-shrink: 0; transition: all 0.15s; display: flex; align-items: center; justify-content: center; font-size: 11px; color: transparent; }
.checkbox-item input:checked + .checkbox-custom { background: #2d8cf0; border-color: #2d8cf0; color: #fff; }
.checkbox-item input:checked + .checkbox-custom::before { content: '✓'; }
.device-name { font-size: 13px; color: rgba(255,255,255,0.75); flex: 1; }
.device-sn { font-size: 11px; color: rgba(255,255,255,0.3); font-family: 'SF Mono', monospace; }
.share-link-box { margin-top: 20px; padding: 16px; background: rgba(45,140,240,0.04); border: 1px solid rgba(45,140,240,0.1); border-radius: 8px; }
.link-row { display: flex; gap: 8px; }
.link-input { flex: 1; padding: 7px 10px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 4px; color: rgba(255,255,255,0.6); font-size: 12px; font-family: 'SF Mono', monospace; outline: none; }
.copy-btn { padding: 6px 16px; background: #2d8cf0; border: none; border-radius: 4px; color: #fff; font-size: 12px; cursor: pointer; }
.copy-btn:hover { background: #5cadff; }
.link-hint { margin-top: 8px; font-size: 11px; color: rgba(255,255,255,0.25); }
.btn { padding: 7px 20px; border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; background: transparent; color: rgba(255,255,255,0.6); cursor: pointer; font-size: 13px; transition: all 0.15s; }
.btn:hover { background: rgba(255,255,255,0.05); }
.btn.primary { background: #2d8cf0; border-color: #2d8cf0; color: #fff; }
.btn.primary:hover { background: #5cadff; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
