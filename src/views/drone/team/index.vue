<template>
  <div class="project-details router-team">
    <!-- ====== PROJECT APP CONTAINER (386px) ====== -->
    <div id="project-app-container" class="project-app-container">
      <div class="project-app-main">
        <!-- Title bar: 386x56 -->
        <div class="fh2-title">
          <div class="menu-list-icon" @click="onNavigate('home')">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 3h14v2H3zm0 6h14v2H3zm0 6h14v2H3z"/></svg>
          </div>
          <span class="project-name">text</span>
        </div>

        <!-- Content: 64px nav + 322px panel -->
        <div class="fh2-content">
          <!-- 64px Sidebar Nav -->
          <div class="sidebar-nav">
            <div class="nav-icons-top">
              <button v-for="item in topNavItems" :key="item.id"
                :class="['nav-icon-btn', { active: activeNav === item.id }]"
                @click="onNavigate(item.id)" :title="item.label">
                <component :is="item.icon" :size="20" />
              </button>
            </div>
            <div class="nav-spacer" />
            <div class="nav-icons-mid">
              <button v-for="item in midNavItems" :key="item.id"
                :class="['nav-icon-btn', { active: activeNav === item.id }]"
                @click="onNavigate(item.id)" :title="item.label">
                <component :is="item.icon" :size="20" />
              </button>
            </div>
            <div class="nav-spacer" />
            <div class="nav-icons-bottom">
              <button :class="['nav-icon-btn', { active: activeNav === 'settings' }]"
                @click="showProjectSettings = true" title="项目设置">
                <Setting :size="20" />
              </button>
              <div class="nav-msg-btn" @click="showMsgCenter = true">
                <el-badge :value="unreadCount" :hidden="!unreadCount">
                  <ChatDotRound :size="18" />
                </el-badge>
              </div>
            </div>
          </div>

          <!-- 322px Content Panel -->
          <div class="main-content">
            <div class="team-container">
              <!-- Search -->
              <div class="team-search">
                <div class="search-input-wrap">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>
                  <input v-model="searchText" placeholder="搜索机场名称或 SN" />
                </div>
              </div>

              <!-- Airport section -->
              <div class="team-section" v-for="section in panelSections" :key="section.key">
                <div class="section-header" @click="section.open = !section.open">
                  <span class="section-arrow">{{ section.open ? '▼' : '▶' }}</span>
                  <span class="section-label">{{ section.title }}</span>
                  <el-tooltip v-if="section.tip" :content="section.tip" placement="right" trigger="click">
                    <span class="section-tip" @click.stop><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></span>
                  </el-tooltip>
                </div>
                <div v-show="section.open" class="section-body">
                  <!-- Airport: Dock cards -->
                  <template v-if="section.key === 'airport'">
                    <div v-for="dock in docks" :key="dock.id" class="dock-card" @click="onSelectDock(dock)">
                      <!-- Mission row -->
                      <div class="dock-mission-row">
                        <div class="mission-badge failed">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                          <span>执行失败</span>
                        </div>
                        <span class="mission-plan-btn" @click.stop="onMissionClick(dock)">新建计划</span>
                        <span class="mission-window-btn" @click.stop="showDeviceInfoDrawer = true" title="设备信息">
                          <svg width="16" height="16" viewBox="0 0 16 16"><g><path d="M1 13V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1zm12.5-.5h-11v-9h11v9zM12 5H7v4h5V5z" fill="currentColor" fill-rule="evenodd"/></g></svg>
                        </span>
                      </div>
                      <!-- Device row -->
                      <div class="dock-device-row">
                        <div class="dock-device-left">
                          <div class="dock-name-row"><span class="dock-label">Dock</span><span class="dock-name">{{ dock.name }}</span></div>
                          <div class="dock-status-row" @click.stop="showMsg('设备状态: ' + dock.name)">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
                            <span>设备空闲中</span>
                            <span class="idle-count">2</span>
                          </div>
                          <div class="dock-detail-row">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="15" y2="6"/><line x1="9" y1="10" x2="15" y2="10"/></svg>
                            <span>飞行器电池不在位，或电量极低已进入休眠模式</span>
                          </div>
                          <div class="dock-shutdown-row">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
                            <span>舱内关机</span>
                            <span class="shutdown-na">N/A</span>
                          </div>
                          <div class="dock-model-row">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="15" y2="6"/><line x1="9" y1="10" x2="15" y2="10"/></svg>
                            <span>{{ dock.type }}</span>
                          </div>
                        </div>
                        <button class="dock-cockpit-btn" @click.stop="onCockpitClick(dock)" title="驾驶舱">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                        </button>
                      </div>
                    </div>
                    <div v-if="docks.length === 0" class="section-empty">暂无机场设备</div>
                  </template>

                  <!-- Online: Callsign -->
                  <template v-if="section.key === 'online'">
                    <div class="callsign-row" @click="showEditCallsign = true">
                      <span class="callsign-label">我的项目呼号</span>
                      <span class="callsign-value">{{ projectCallsign }}</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
                    </div>
                  </template>

                  <!-- People -->
                  <template v-if="section.key === 'people'">
                    <div class="person-item" v-for="name in ['zhou']" :key="name">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>
                      <span>{{ name }}</span>
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Collapse chevron -->
        <span class="drawer-chevron" @click="sidebarCollapsed = !sidebarCollapsed">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
        </span>
      </div>
    </div>

    <!-- ====== MAP + COCKPIT AREA ====== -->
    <div class="imagery-detail-wrapper">
      <!-- Cesium Map -->
      <div class="map-wrapper" @contextmenu.prevent="onMapContext">
        <div ref="mapRef" id="team-map" class="cesium-map" />

        <!-- Map top-left buttons -->
        <div class="map-top-left-btns">
          <button class="map-action-btn" @click="showMultiStream = true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="20" height="14" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M8 22h8M12 18v4"/></svg>
            <span>多路直播</span>
          </button>
          <button class="map-action-btn" @click="showLiveSharing = true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M15.5 6.5l-7.5 4.5M15.5 17.5l-7.5-4.5"/></svg>
            <span>直播分享</span>
          </button>
        </div>

        <!-- Map tips button -->
        <button class="map-tips-btn" @click="showOperationTips = true">?</button>

        <!-- Right-side map controls -->
        <div class="map-right-ctrls">
          <div class="map-ctrl-group">
            <button class="map-ctrl-btn" @click="zoomIn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
            <div class="map-ctrl-div" />
            <button class="map-ctrl-btn" @click="zoomOut"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/></svg></button>
          </div>
          <div class="map-ctrl-compass" @click="resetView">
            <svg width="28" height="28" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="0.8" opacity="0.3" fill="none"/><polygon points="12,4 13.5,10.5 12,12 10.5,10.5" fill="#2d8cf0"/><polygon points="12,20 10.5,13.5 12,12 13.5,13.5" fill="rgba(255,255,255,0.1)"/><text x="12" y="8.5" text-anchor="middle" fill="rgba(255,255,255,0.5)" font-size="3.5" font-weight="700">N</text></svg>
          </div>
          <button class="map-ctrl-btn dim-btn" :class="{ active: is3D }" @click="toggle3D">{{ is3D ? '3D' : '2D' }}</button>
          <div class="map-ctrl-info">
            <span>{{ zoomLevel }}</span><span class="ctrl-info-sep">|</span><span>{{ mapDist }}</span>
          </div>
        </div>

        <!-- Bottom coordinates -->
        <div class="map-coord-bar">
          <span>ASL: {{ coordInfo.asl }}</span><span class="coord-sep">|</span>
          <span>HAE: {{ coordInfo.hae }}</span><span class="coord-sep">|</span>
          <span>{{ coordInfo.wgs84 }}</span>
        </div>
      </div>

      <!-- Right cockpit sidebar (always visible, 200px) -->
      <div class="cockpit-right-bar">
        <div class="cr-section">
          <div class="cr-section-title">中继控制</div>
          <div class="cr-empty">无中继设备</div>
        </div>
        <div class="cr-section">
          <div class="cr-section-title">AI 识别告警</div>
          <div class="cr-empty">无告警信息</div>
        </div>
        <div class="cr-section">
          <div class="cr-section-title">航线信息</div>
          <div class="cr-empty">无执行中航线</div>
        </div>
        <div class="cr-section cr-live">
          <div class="cr-section-title">机场直播</div>
          <div class="cr-live-empty">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" opacity="0.15"><rect x="2" y="4" width="20" height="14" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M8 22h8M12 18v4"/></svg>
            <span>无直播信号</span>
          </div>
        </div>
      </div>

      <!-- Bottom wayline info bar -->
      <div class="wayline-bottom-bar">
        <span class="wl-label">航线</span>
        <span class="wl-empty">当前无执行中航线任务</span>
      </div>
    </div>

    <!-- ====== ALL DIALOGS ====== -->
    <DeviceInfoPanel :visible="showDeviceInfoDrawer" @close="showDeviceInfoDrawer = false" />
    <OperationTips :visible="showOperationTips" @close="showOperationTips = false" />
    <FlightMissionDialog :visible="showMissionDialog" :dock-name="missionDockName" @close="showMissionDialog = false" @view-mission="(r) => showMsg('查看任务: ' + r.name)" @view-plan-library="() => { showMissionDialog = false }" />
    <EditCallsignDialog :visible="showEditCallsign" :value="projectCallsign" @close="showEditCallsign = false" @save="onSaveCallsign" />
    <MessageCenter :visible="showMsgCenter" @close="showMsgCenter = false" />
    <LiveSharingDialog :visible="showLiveSharing" @close="showLiveSharing = false" />
    <MultiStreamDialog :visible="showMultiStream" @close="showMultiStream = false" />
    <ProjectSettingsDialog :visible="showProjectSettings" @close="showProjectSettings = false" @add-device="showMsg('添加设备')" />
    <MapContextMenu :visible="ctxMenu.visible" :x="ctxMenu.x" :y="ctxMenu.y" @close="ctxMenu.visible = false" @action="onContextAction" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import { HomeFilled, FolderOpened, Picture, Monitor, UserFilled, Connection, DataBoard, TrendCharts, Grid, Setting, ChatDotRound } from '@element-plus/icons-vue'

import { useRouter } from 'vue-router'
import OperationTips from './components/OperationTips.vue'
import EditCallsignDialog from './components/EditCallsignDialog.vue'
import FlightMissionDialog from './components/FlightMissionDialog.vue'
import MessageCenter from './components/MessageCenter.vue'
import LiveSharingDialog from './components/LiveSharingDialog.vue'
import MultiStreamDialog from './components/MultiStreamDialog.vue'
import ProjectSettingsDialog from './components/ProjectSettingsDialog.vue'
import DeviceInfoPanel from './components/DeviceInfoPanel.vue'
import MapContextMenu from './components/MapContextMenu.vue'

const activeNav = ref('team')
const unreadCount = ref(3)
const projectCallsign = ref('zhou')
const searchText = ref('')
const sidebarCollapsed = ref(false)
const router = useRouter();

const topNavItems = [
  { id: 'home', icon: HomeFilled, label: '首页' },
  { id: 'project', icon: FolderOpened, label: '项目' },
  { id: 'media', icon: Picture, label: '媒体' },
  { id: 'device', icon: Monitor, label: '设备' },
  { id: 'team', icon: UserFilled, label: '团队' },
  { id: 'wayline', icon: Connection, label: '航线' },
]
const midNavItems = [
  { id: 'data', icon: DataBoard, label: '数据' },
  { id: 'algorithm', icon: TrendCharts, label: '算法' },
  { id: 'tools', icon: Grid, label: '工具' },
]

const panelSections = reactive([
  { key: 'airport', title: '机场', open: true, tip: '项目设备调度：通过地图右键菜单可进行项目设备调度操作，如选择设备飞向、全部返航。设备添加：需在设备管理中配置设备的所属项目' },
  { key: 'online', title: '在线设备', open: false, tip: '行业无人机绑定：DJI 行业手飞无人机可在项目设置添加设备，或用 pilot 2 绑定设备至该组织。直播设备推流上云：DJI Dock 2 及 DJI FlyCarts 30 等机场设备可在司空 2 上直接推流直播' },
  { key: 'people', title: '独立人员', open: true, tip: '独立人员包含：电脑端访问的成员。遥控器登录但未连接飞行器的成员' },
])

const docks = [
  { id: '1', name: 'a', sn: 'DOCK-001', type: '经纬 M30 T', status: 'idle', location: { lng: 113.942, lat: 22.543 } },
  { id: '2', name: 'b', sn: 'DOCK-002', type: '经纬 M30 T', status: 'online', location: { lng: 113.930, lat: 22.530 } },
]

const showOperationTips = ref(false); const showEditCallsign = ref(false); const showMsgCenter = ref(false)
const showMissionDialog = ref(false); const showLiveSharing = ref(false); const showMultiStream = ref(false)
const showProjectSettings = ref(false); const showDeviceInfoDrawer = ref(false)
const missionDockName = ref('')
const ctxMenu = reactive({ visible: false, x: 0, y: 0, mode: 'map' as 'map' | 'device' })

// Cesium map
const mapRef = ref<HTMLDivElement | null>(null)
let viewer: any = null; let mouseHandler: any = null
const is3D = ref(true); const zoomLevel = ref('100%'); const mapDist = ref('50 m')
const coordInfo = reactive({ asl: '0.0 m', hae: '0.0 m', wgs84: 'WGS 84' })

function initCesium() {
  if (!mapRef.value || typeof Cesium === 'undefined') return
  const token = '9bc6e9ae756743e011a53644b939f0dc'
  viewer = new Cesium.Viewer('team-map', {
    imageryProvider: new Cesium.UrlTemplateImageryProvider({ url: 'http://t{s}.tianditu.gov.cn/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=' + token, subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'], maximumLevel: 18, enablePickFeatures: false }),
    baseLayerPicker: false, geocoder: false, homeButton: false, sceneModePicker: false, navigationHelpButton: false, animation: false, timeline: false, fullscreenButton: false, infoBox: false, selectionIndicator: false, creditContainer: document.createElement('div'),
  })
  viewer.camera.setView({ destination: Cesium.Cartesian3.fromDegrees(113.95, 22.55, 8000), orientation: { heading: 0, pitch: Cesium.Math.toRadians(-60), roll: 0 } })
  mouseHandler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas)
  mouseHandler.setInputAction((mov: any) => { const cart = viewer.camera.pickEllipsoid(mov.endPosition, viewer.scene.globe.ellipsoid); if (cart) { const c = Cesium.Cartographic.fromCartesian(cart); coordInfo.asl = (c.height || 0).toFixed(1) + ' m'; coordInfo.hae = coordInfo.asl } }, Cesium.ScreenSpaceEventType.MOUSE_MOVE)
  viewer.camera.changed.addEventListener(() => { const h = viewer.camera.positionCartographic?.height; if (h) { mapDist.value = Math.round(h) + ' m'; zoomLevel.value = Math.round(Math.max(3, Math.min(200, 50000 / h) * 100)) + '%' } })
  docks.forEach(d => { if (!d.location) return; viewer.entities.add({ position: Cesium.Cartesian3.fromDegrees(d.location.lng, d.location.lat, 0), name: d.name, billboard: { image: 'data:image/svg+xml,' + encodeURIComponent(d.status === 'online' ? '<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#00C853"/><circle cx="10" cy="10" r="3" fill="white"/></svg>' : '<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#666"/><circle cx="10" cy="10" r="3" fill="#333"/></svg>'), verticalOrigin: Cesium.VerticalOrigin.BOTTOM, scale: 0.7 } }) })
}
function zoomIn() { viewer?.camera.zoomIn(500) }
function zoomOut() { viewer?.camera.zoomOut(500) }
function resetView() { viewer?.camera.flyTo({ destination: Cesium.Cartesian3.fromDegrees(113.95, 22.55, 8000), orientation: { heading: 0, pitch: Cesium.Math.toRadians(-60), roll: 0 } }) }
function toggle3D() { if (!viewer) return; is3D.value = !is3D.value; viewer.scene.mode = is3D.value ? Cesium.SceneMode.SCENE3D : Cesium.SceneMode.SCENE2D }
function onMapContext(e: MouseEvent) { ctxMenu.x = e.clientX; ctxMenu.y = e.clientY; ctxMenu.visible = true }
function onContextAction(key: string) { showMsg(key) }

function onNavigate(id: string) { activeNav.value = id; ElMessage.info(`导航: ${id}`) }
function onSelectDock(d: any) { if (d.location && viewer) { viewer.camera.flyTo({ destination: Cesium.Cartesian3.fromDegrees(d.location.lng, d.location.lat, 3000) }) } }
function showMsg(text: string) { ElMessage.info(text) }
function onSaveCallsign(val: string) { projectCallsign.value = val; ElMessage.success('项目呼号已更新') }
function onMissionClick(d: any) { missionDockName.value = d.name; showMissionDialog.value = true }
function onCockpitClick(d: any) { router.push('/drone/team/cockpit') }

onMounted(() => { nextTick(() => { try { initCesium() } catch (e) { console.warn(e) } }) })
onUnmounted(() => { if (mouseHandler) { mouseHandler.destroy(); mouseHandler = null } if (viewer) { viewer.destroy(); viewer = null } })
</script>

<style scoped>
/* ====== EXACT DJI FH2 LAYOUT ====== */
.project-details {
  position: fixed; top: 0; left: 0; z-index: 2000; width: 100vw; height: 100vh;
  display: flex; overflow: hidden;
  background: var(--fh2-basic-bg-color, #232323);
  color: rgba(255,255,255,0.75);
  font-family: -apple-system, 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif;
  font-size: 13px;
}

/* ====== PROJECT APP (386px) ====== */
.project-app-container { width: 386px; min-width: 386px; height: 100%; position: relative; }
.project-app-main { height: 100%; display: flex; flex-direction: column; }

/* Title bar 386x56 */
.fh2-title { height: 56px; min-height: 56px; display: flex; align-items: center; padding: 0 16px; gap: 12px; background: var(--fh2-sub-bg-color, #282828); border-bottom: 1px solid rgba(255,255,255,0.04); }
.menu-list-icon { width: 20px; height: 20px; cursor: pointer; color: rgba(255,255,255,0.4); display: flex; align-items: center; }
.menu-list-icon:hover { color: rgba(255,255,255,0.7); }
.project-name { font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.85); flex: 1; }

/* Content area: sidebar(64) + main(322) */
.fh2-content { flex: 1; display: flex; overflow: hidden; }

/* 64px Sidebar Nav */
.sidebar-nav { width: 64px; min-width: 64px; height: 100%; display: flex; flex-direction: column; align-items: center; background: rgba(0,0,0,0.2); border-right: 1px solid rgba(255,255,255,0.03); padding: 20px 0; }
.nav-icons-top, .nav-icons-mid, .nav-icons-bottom { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.nav-spacer { flex: 1; }
.nav-icon-btn { display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border: none; background: transparent; color: rgba(255,255,255,0.2); cursor: pointer; border-radius: 6px; transition: all 0.15s; }
.nav-icon-btn:hover { background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.45); }
.nav-icon-btn.active { color: var(--fh2-primary-color, #2d8cf0); background: rgba(45,140,240,0.08); }
.nav-msg-btn { display: flex; align-items: center; justify-content: center; width: 40px; height: 32px; color: rgba(255,255,255,0.2); cursor: pointer; border-radius: 6px; margin-top: 4px; }
.nav-msg-btn:hover { color: rgba(255,255,255,0.45); background: rgba(255,255,255,0.04); }

/* 322px Content */
.main-content { width: 322px; min-width: 322px; height: 100%; overflow-y: auto; background: var(--fh2-sub-bg-color, #282828); }
.team-container { display: flex; flex-direction: column; }

/* Search */
.team-search { padding: 10px 14px; border-bottom: 1px solid rgba(255,255,255,0.03); }
.search-input-wrap { display: flex; align-items: center; gap: 6px; padding: 5px 10px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); border-radius: 4px; }
.search-input-wrap svg { opacity: 0.2; flex-shrink: 0; color: currentColor; }
.search-input-wrap input { flex: 1; border: none; background: transparent; outline: none; color: rgba(255,255,255,0.6); font-size: 12px; font-family: inherit; }
.search-input-wrap input::placeholder { color: rgba(255,255,255,0.15); }
.search-input-wrap:focus-within { border-color: rgba(45,140,240,0.3); }

/* Sections */
.team-section { border-bottom: 1px solid rgba(255,255,255,0.02); }
.section-header { display: flex; align-items: center; padding: 10px 14px 10px 12px; cursor: pointer; user-select: none; gap: 6px; }
.section-header:hover { background: rgba(255,255,255,0.01); }
.section-arrow { font-size: 10px; color: rgba(255,255,255,0.2); width: 10px; }
.section-label { flex: 1; font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.8); }
.section-tip { opacity: 0.2; cursor: pointer; display: flex; }
.section-tip:hover { opacity: 0.4; }
.section-empty { padding: 12px 16px; color: rgba(255,255,255,0.1); font-size: 11px; text-align: center; }

/* Dock Cards */
.dock-card { cursor: pointer; border-bottom: 1px solid rgba(255,255,255,0.015); }
.dock-card:hover { background: rgba(255,255,255,0.005); }
.dock-mission-row { display: flex; align-items: center; padding: 7px 14px 7px 12px; gap: 6px; }
.mission-badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 6px; border-radius: 3px; font-size: 11px; }
.mission-badge.failed { background: rgba(231,1,2,0.1); color: #FF6B4A; }
.mission-badge svg { opacity: 0.6; }
.mission-plan-btn { flex: 1; text-align: right; font-size: 11px; color: rgba(255,255,255,0.25); cursor: pointer; }
.mission-plan-btn:hover { color: var(--fh2-primary-color, #2d8cf0); }
.mission-window-btn { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; opacity: 0.12; cursor: pointer; border-radius: 3px; color: rgba(255,255,255,0.5); }
.mission-window-btn:hover { opacity: 0.35; background: rgba(45,140,240,0.06); }

.dock-device-row { display: flex; }
.dock-device-left { flex: 1; min-width: 0; }
.dock-name-row { display: flex; align-items: baseline; gap: 5px; padding: 4px 12px 6px; }
.dock-label { font-size: 10px; color: rgba(255,255,255,0.2); }
.dock-name { font-size: 14px; color: rgba(255,255,255,0.85); font-weight: 600; }
.dock-status-row { display: flex; align-items: center; gap: 6px; padding: 4px 12px; cursor: pointer; }
.dock-status-row svg { opacity: 0.2; flex-shrink: 0; }
.dock-status-row span { font-size: 12px; color: rgba(255,255,255,0.45); flex: 1; }
.idle-count { display: inline-flex; align-items: center; justify-content: center; min-width: 16px; height: 16px; padding: 0 4px; background: rgba(25,190,107,0.1); color: #19BE6B; border-radius: 8px; font-size: 10px; font-weight: 600; flex: none !important; }
.dock-detail-row { display: flex; align-items: flex-start; gap: 6px; padding: 3px 12px; }
.dock-detail-row svg { opacity: 0.2; flex-shrink: 0; margin-top: 1px; }
.dock-detail-row span { font-size: 11px; color: rgba(255,255,255,0.2); line-height: 1.4; }
.dock-shutdown-row { display: flex; align-items: center; gap: 6px; padding: 4px 12px; cursor: pointer; }
.dock-shutdown-row svg { opacity: 0.2; flex-shrink: 0; }
.dock-shutdown-row span { font-size: 12px; color: rgba(255,255,255,0.4); flex: 1; }
.shutdown-na { font-size: 10px; color: rgba(255,255,255,0.4); font-family: 'SF Mono', 'Consolas', monospace; flex: none !important; }
.dock-model-row { display: flex; align-items: center; gap: 6px; padding: 4px 12px 5px; }
.dock-model-row svg { opacity: 0.2; flex-shrink: 0; }
.dock-model-row span { font-size: 11px; color: rgba(255,255,255,0.25); }

.dock-cockpit-btn { width: 28px; min-width: 28px; display: flex; align-items: center; justify-content: center; border: none; border-left: 1px solid rgba(255,255,255,0.03); background: transparent; opacity: 0.1; cursor: pointer; transition: all 0.15s; }
.dock-cockpit-btn:hover { opacity: 0.35; background: rgba(45,140,240,0.06); }

/* Callsign / People */
.callsign-row { display: flex; align-items: center; padding: 8px 14px 8px 12px; gap: 8px; font-size: 12px; cursor: pointer; }
.callsign-row:hover { background: rgba(255,255,255,0.01); }
.callsign-label { color: rgba(255,255,255,0.25); }
.callsign-value { color: rgba(255,255,255,0.55); font-weight: 500; flex: 1; }
.callsign-row svg { opacity: 0.15; }
.person-item { display: flex; align-items: center; gap: 8px; padding: 6px 14px 6px 12px; font-size: 12px; color: rgba(255,255,255,0.45); }
.person-item svg { opacity: 0.25; flex-shrink: 0; }

/* Drawer chevron */
.drawer-chevron { position: absolute; right: 0; top: 50%; transform: translateY(-50%); z-index: 10; width: 20px; height: 48px; background: #232323; display: flex; align-items: center; justify-content: center; cursor: pointer; border-radius: 0 4px 4px 0; box-shadow: 0 0 5px rgba(0,0,0,0.4); color: rgba(255,255,255,0.4); }
.drawer-chevron:hover { color: rgba(255,255,255,0.7); }

/* ====== MAP + COCKPIT AREA ====== */
.imagery-detail-wrapper { flex: 1; position: relative; display: flex; flex-direction: column; overflow: hidden; }

/* Map */
.map-wrapper { flex: 1; position: relative; overflow: hidden; }
.cesium-map { width: 100%; height: 100%; }

.map-top-left-btns { position: absolute; top: 10px; left: 10px; z-index: 110; display: flex; gap: 6px; }
.map-action-btn { display: flex; align-items: center; gap: 4px; padding: 5px 10px; background: rgba(0,0,0,0.45); backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.05); border-radius: 4px; color: rgba(255,255,255,0.45); font-size: 11px; cursor: pointer; transition: all 0.15s; }
.map-action-btn:hover { background: rgba(45,140,240,0.06); border-color: rgba(45,140,240,0.12); color: var(--fh2-primary-color, #2d8cf0); }

.map-tips-btn { position: absolute; top: 10px; right: 220px; z-index: 110; width: 22px; height: 22px; border: 1px solid rgba(255,255,255,0.06); border-radius: 3px; background: rgba(0,0,0,0.45); backdrop-filter: blur(6px); color: rgba(255,255,255,0.25); cursor: pointer; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
.map-tips-btn:hover { color: var(--fh2-primary-color, #2d8cf0); border-color: rgba(45,140,240,0.12); }

/* Right controls */
.map-right-ctrls { position: absolute; right: 215px; bottom: 45px; z-index: 110; display: flex; flex-direction: column; align-items: center; gap: 4px; }
.map-ctrl-group { display: flex; flex-direction: column; align-items: center; background: rgba(0,0,0,0.4); backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.04); border-radius: 4px; overflow: hidden; }
.map-ctrl-btn { width: 28px; height: 24px; border: none; background: transparent; color: rgba(255,255,255,0.3); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 10px; transition: all 0.1s; }
.map-ctrl-btn:hover { background: rgba(45,140,240,0.06); color: var(--fh2-primary-color, #2d8cf0); }
.map-ctrl-div { width: 16px; height: 1px; background: rgba(255,255,255,0.05); }
.map-ctrl-compass { cursor: pointer; opacity: 0.4; }
.map-ctrl-compass:hover { opacity: 0.7; }
.dim-btn { font-size: 10px; font-weight: 700; background: rgba(0,0,0,0.4) !important; backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.04) !important; border-radius: 4px; width: 28px; height: 24px; color: rgba(255,255,255,0.25); }
.dim-btn.active { color: var(--fh2-primary-color, #2d8cf0); }
.map-ctrl-info { display: flex; align-items: center; gap: 4px; padding: 1px 6px; background: rgba(0,0,0,0.4); backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.03); border-radius: 2px; font-size: 10px; font-family: 'SF Mono', 'Consolas', monospace; color: rgba(255,255,255,0.25); }
.ctrl-info-sep { opacity: 0.15; }

/* Coordinate bar */
.map-coord-bar { position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); z-index: 110; display: flex; align-items: center; gap: 8px; padding: 2px 10px; background: rgba(0,0,0,0.4); backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.03); border-radius: 2px; font-size: 10px; font-family: 'SF Mono', 'Consolas', monospace; color: rgba(255,255,255,0.3); }
.coord-sep { opacity: 0.12; }

/* ====== RIGHT COCKPIT BAR (200px) ====== */
.cockpit-right-bar { position: absolute; right: 0; top: 0; width: 200px; height: calc(100% - 28px); background: var(--fh2-sub-bg-color, #282828); border-left: 1px solid rgba(255,255,255,0.04); display: flex; flex-direction: column; overflow-y: auto; }
.cr-section { padding: 12px 14px; border-bottom: 1px solid rgba(255,255,255,0.02); }
.cr-section.cr-live { flex: 1; display: flex; flex-direction: column; }
.cr-section-title { font-size: 10px; font-weight: 600; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
.cr-empty { font-size: 11px; color: rgba(255,255,255,0.1); text-align: center; padding: 16px 0; }
.cr-live-empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; color: rgba(255,255,255,0.08); font-size: 11px; }

/* ====== BOTTOM WAYLINE BAR ====== */
.wayline-bottom-bar { position: absolute; bottom: 0; right: 0; left: 0; height: 28px; display: flex; align-items: center; gap: 10px; padding: 0 14px; background: rgba(40,40,40,0.95); border-top: 1px solid rgba(255,255,255,0.03); font-size: 11px; }
.wl-label { color: rgba(255,255,255,0.25); font-weight: 600; }
.wl-empty { color: rgba(255,255,255,0.1); }
</style>
