<template>
  <transition name="fade">
    <div v-if="visible" class="overlay" @click.self="$emit('close')">
      <div class="dialog large">
        <div class="dialog-header">
          <span class="dialog-title">项目设置</span>
          <button class="dialog-close" @click="$emit('close')">✕</button>
        </div>
        <div class="dialog-body">
          <div class="tabs-row">
            <button v-for="t in tabs" :key="t.key" class="tab-btn" :class="{ active: activeTab === t.key }" @click="activeTab = t.key">{{ t.label }}</button>
          </div>
          <div class="tab-content" v-if="activeTab === 'info'">
            <div class="form-group"><label class="form-label">项目名称</label><input v-model="form.name" class="form-input" placeholder="输入项目名称" /></div>
            <div class="form-group"><label class="form-label">项目描述</label><textarea v-model="form.desc" class="form-textarea" rows="3" placeholder="输入项目描述" /></div>
            <div class="form-row">
              <div class="form-group half"><label class="form-label">行业类型</label><input v-model="form.industry" class="form-input" placeholder="如: 测绘" /></div>
              <div class="form-group half"><label class="form-label">项目位置</label><input v-model="form.location" class="form-input" placeholder="如: 深圳" /></div>
            </div>
          </div>
          <div class="tab-content" v-if="activeTab === 'members'">
            <div class="section-header"><span>项目成员 ({{ members.length }})</span><button class="add-btn" @click="addMember">+ 添加成员</button></div>
            <div class="member-list">
              <div v-for="m in members" :key="m.id" class="member-row">
                <div class="member-avatar">{{ m.name[0] }}</div>
                <div class="member-info"><span class="member-name">{{ m.name }}</span><span class="member-email">{{ m.email }}</span></div>
                <span class="member-role" :class="m.role">{{ roleLabel(m.role) }}</span>
                <button class="member-remove" @click="removeMember(m.id)" title="移除">✕</button>
              </div>
            </div>
          </div>
          <div class="tab-content" v-if="activeTab === 'devices'">
            <div class="section-header"><span>项目设备</span><button class="add-btn" @click="$emit('addDevice')">+ 添加设备</button></div>
            <div class="device-list">
              <div v-for="d in projectDevices" :key="d.id" class="device-row">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2d8cf0" stroke-width="1.2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="15" y2="6"/></svg>
                <div class="device-info"><span class="dc-name">{{ d.name }}</span><span class="dc-sn">{{ d.sn }}</span></div>
                <span class="dc-status" :class="d.status">{{ d.status === 'online' ? '在线' : '离线' }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="dialog-footer">
          <button class="btn secondary" @click="$emit('close')">取消</button>
          <button class="btn primary" @click="save">保存设置</button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

defineProps<{ visible: boolean }>()
defineEmits<{ close: []; addDevice: [] }>()

const activeTab = ref('info')
const tabs = [{ key: 'info', label: '基本信息' }, { key: 'members', label: '成员管理' }, { key: 'devices', label: '设备管理' }]
const form = reactive({ name: 'zhou', desc: '无人机巡检项目', industry: '测绘', location: '深圳' })
const members = ref([{ id: '1', name: 'zhou', email: 'zhou@example.com', role: 'admin' }, { id: '2', name: '王工', email: 'wang@example.com', role: 'member' }])
const projectDevices = ref([{ id: '1', name: 'a', sn: 'DOCK-001', status: 'online' }, { id: '2', name: 'b', sn: 'DOCK-002', status: 'offline' }])

function roleLabel(r: string) { return r === 'admin' ? '管理员' : '成员' }
function removeMember(id: string) { members.value = members.value.filter(m => m.id !== id); ElMessage.success('成员已移除') }
function addMember() { ElMessage.info('添加成员功能（对接组织管理）') }
function save() { ElMessage.success('项目设置已保存') }
</script>

<style scoped>
.overlay { position: fixed; top: 0; left: 0; z-index: 5000; width: 100vw; height: 100vh; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; }
.dialog { background: #1A1D2E; border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; display: flex; flex-direction: column; overflow: hidden; max-height: 80vh; }
.dialog.large { width: 560px; }
.dialog-header { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.06); }
.dialog-title { font-size: 15px; font-weight: 600; color: rgba(255,255,255,0.9); }
.dialog-close { width: 24px; height: 24px; border: none; background: transparent; color: rgba(255,255,255,0.3); cursor: pointer; border-radius: 4px; font-size: 14px; display: flex; align-items: center; justify-content: center; }
.dialog-close:hover { background: rgba(255,255,255,0.06); color: #fff; }
.dialog-body { flex: 1; overflow-y: auto; }
.dialog-footer { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 20px; border-top: 1px solid rgba(255,255,255,0.06); }
.tabs-row { display: flex; border-bottom: 1px solid rgba(255,255,255,0.06); padding: 0 20px; }
.tab-btn { flex: 1; padding: 10px 0; border: none; background: transparent; color: rgba(255,255,255,0.4); font-size: 13px; cursor: pointer; border-bottom: 2px solid transparent; transition: all 0.15s; }
.tab-btn.active { color: #2d8cf0; border-bottom-color: #2d8cf0; }
.tab-content { padding: 20px; }
.form-group { margin-bottom: 16px; }
.form-group.half { flex: 1; margin-bottom: 0; }
.form-row { display: flex; gap: 16px; }
.form-label { display: block; font-size: 12px; color: rgba(255,255,255,0.45); margin-bottom: 6px; }
.form-input, .form-textarea { width: 100%; padding: 8px 12px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 4px; color: rgba(255,255,255,0.7); font-size: 13px; font-family: inherit; outline: none; box-sizing: border-box; }
.form-input:focus, .form-textarea:focus { border-color: rgba(45,140,240,0.3); }
.form-textarea { resize: vertical; min-height: 60px; }
.section-header { display: flex; align-items: center; justify-content: space-between; font-size: 13px; color: rgba(255,255,255,0.6); margin-bottom: 12px; }
.add-btn { padding: 4px 12px; border: 1px solid #2d8cf0; border-radius: 4px; background: transparent; color: #2d8cf0; font-size: 12px; cursor: pointer; }
.add-btn:hover { background: rgba(45,140,240,0.08); }
.member-list, .device-list { display: flex; flex-direction: column; gap: 4px; }
.member-row, .device-row { display: flex; align-items: center; gap: 10px; padding: 8px 12px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04); border-radius: 6px; }
.member-avatar { width: 28px; height: 28px; border-radius: 50%; background: rgba(45,140,240,0.2); color: #2d8cf0; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; flex-shrink: 0; }
.member-info, .device-info { flex: 1; display: flex; flex-direction: column; gap: 1px; }
.member-name { font-size: 13px; color: rgba(255,255,255,0.8); }
.member-email { font-size: 11px; color: rgba(255,255,255,0.3); }
.member-role { font-size: 11px; padding: 2px 8px; border-radius: 10px; }
.member-role.admin { background: rgba(45,140,240,0.12); color: #2d8cf0; }
.member-role.member { background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.5); }
.member-remove { width: 20px; height: 20px; border: none; background: transparent; color: rgba(255,255,255,0.2); cursor: pointer; border-radius: 4px; font-size: 10px; display: flex; align-items: center; justify-content: center; }
.member-remove:hover { background: rgba(255,61,0,0.1); color: #FF6B4A; }
.dc-name { font-size: 13px; color: rgba(255,255,255,0.7); }
.dc-sn { font-size: 10px; color: rgba(255,255,255,0.3); font-family: 'SF Mono', monospace; }
.dc-status { font-size: 11px; padding: 2px 8px; border-radius: 10px; }
.dc-status.online { background: rgba(0,200,83,0.12); color: #00C853; }
.dc-status.offline { background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.35); }
.btn { padding: 7px 20px; border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; background: transparent; color: rgba(255,255,255,0.6); cursor: pointer; font-size: 13px; transition: all 0.15s; }
.btn:hover { background: rgba(255,255,255,0.05); }
.btn.primary { background: #2d8cf0; border-color: #2d8cf0; color: #fff; }
.btn.primary:hover { background: #5cadff; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
