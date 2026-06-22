<template>
	<div class="layout-parent">
		<router-view v-slot="{ Component }">
			<div ref="mapContainerRef" id="cesiumContainer"></div>
			<transition :name="setTransitionName" mode="out-in">
				<keep-alive :include="getKeepAliveNames">
					<component :is="Component" :key="state.refreshRouterViewKey" class="w100" v-show="!isIframePage" />
				</keep-alive>
			</transition>
		</router-view>
		<transition :name="setTransitionName" mode="out-in">
			<Iframes class="w100" v-show="isIframePage" :refreshKey="state.iframeRefreshKey" :name="setTransitionName" :list="state.iframeList" />
		</transition>
	</div>
</template>

<script setup lang="ts" name="layoutParentView">
import { defineAsyncComponent, computed, reactive, onBeforeMount, onUnmounted, nextTick, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useKeepALiveNames } from '/@/stores/keepAliveNames';
import { useThemeConfig } from '/@/stores/themeConfig';
import { Session } from '/@/utils/storage';
import mittBus from '/@/utils/mitt';
import Compass from '/@/components/map/Compass/index.js';
import PolylineDashArrowMaterial from '/@/components/map/draw/PolylineDashArrowMaterial.js';

// 引入组件
const Iframes = defineAsyncComponent(() => import('/@/layout/routerView/iframes.vue'));

// 定义变量内容
const route = useRoute();
const router = useRouter();
const storesKeepAliveNames = useKeepALiveNames();
const storesThemeConfig = useThemeConfig();
const { keepAliveNames, cachedViews } = storeToRefs(storesKeepAliveNames);
const { themeConfig } = storeToRefs(storesThemeConfig);
const state = reactive<ParentViewState>({
	refreshRouterViewKey: '', // 非 iframe tagsview 右键菜单刷新时
	iframeRefreshKey: '', // iframe tagsview 右键菜单刷新时
	keepAliveNameList: [],
	iframeList: [],
});

const mapContainerRef = ref();
// 设置主界面切换动画
const setTransitionName = computed(() => {
	return themeConfig.value.animation;
});
// 获取组件缓存列表(name值)
const getKeepAliveNames = computed(() => {
	return themeConfig.value.isTagsview ? cachedViews.value : state.keepAliveNameList;
});
// 设置 iframe 显示/隐藏
const isIframePage = computed(() => {
	return route.meta.isIframe;
});
// 获取 iframe 组件列表(未进行渲染)
const getIframeListRoutes = async () => {
	router.getRoutes().forEach((v) => {
		if (v.meta.isIframe) {
			v.meta.isIframeOpen = false;
			v.meta.loading = true;
			state.iframeList.push({ ...v });
		}
	});
};
// 页面加载前，处理缓存，页面刷新时路由缓存处理
onBeforeMount(() => {
	state.keepAliveNameList = keepAliveNames.value;
	mittBus.on('onTagsViewRefreshRouterView', (fullPath: string) => {
		state.keepAliveNameList = keepAliveNames.value.filter((name: string) => route.name !== name);
		state.refreshRouterViewKey = '';
		state.iframeRefreshKey = '';
		nextTick(() => {
			state.refreshRouterViewKey = fullPath;
			state.iframeRefreshKey = fullPath;
			state.keepAliveNameList = keepAliveNames.value;
		});
	});
});
// 页面加载时
onMounted(() => {
	getIframeListRoutes();
	nextTick(() => {
		initMap();
		setTimeout(() => {
			if (themeConfig.value.isCacheTagsView) {
				let tagsViewArr: RouteItem[] = Session.get('tagsViewList') || [];
				cachedViews.value = tagsViewArr.filter((item) => item.meta?.isKeepAlive).map((item) => item.name as string);
			}
		}, 0);
	});
	window.onresize = () => {
		mapResize();
	};
});
// 页面卸载时
onUnmounted(() => {
	mittBus.off('onTagsViewRefreshRouterView', () => {});
});
const initMap = () => {
	const token = '9bc6e9ae756743e011a53644b939f0dc';
	const tdtUrl = 'http://t{s}.tianditu.gov.cn/';
	const subdomains = ['0', '1', '2', '3', '4', '5', '6', '7'];
	// 叠加影像服务
	const imgMap = new Cesium.UrlTemplateImageryProvider({
		url: tdtUrl + 'DataServer?T=img_w&x={x}&y={y}&l={z}&tk=' + token,
		subdomains: subdomains,
		tilingScheme: new Cesium.WebMercatorTilingScheme(),
		maximumLevel: 18,
		enablePickFeatures: false,
	});

	// 叠加地形服务
	const terrain = new Cesium.Terrain(
		Cesium.CesiumTerrainProvider.fromUrl('https://www.supermapol.com/realspace/services/3D-stk_terrain/rest/realspace/datas/info/data/path')
	);

	const viewer = new Cesium.Viewer('cesiumContainer', {
		geocoder: false,
		homeButton: false,
		fullscreenButton: true,
		vrButton: false,
		baseLayerPicker: false,
		infoBox: false,
		selectionIndicator: true,
		animation: false,
		timeline: false,
		shouldAnimate: true,
		navigationHelpButton: false,
		sceneModePicker: false,
		navigationInstructionsInitiallyVisible: false,
		terrain: terrain,
		baseLayer: new Cesium.ImageryLayer(imgMap),
	});
	new PolylineDashArrowMaterial();
	// 叠加国界服务
	const iboMap = new Cesium.UrlTemplateImageryProvider({
		url: tdtUrl + 'DataServer?T=ibo_w&x={x}&y={y}&l={z}&tk=' + token,
		subdomains: subdomains,
		tilingScheme: new Cesium.WebMercatorTilingScheme(),
		maximumLevel: 18,
		enablePickFeatures: false,
	});
	viewer.imageryLayers.addImageryProvider(iboMap);
	const wmtMap = new Cesium.WebMapTileServiceImageryProvider({
		url:
			tdtUrl +
			'cia_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=cia&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&tk=' +
			token,
		layer: 'tdtAnnoLayer',
		subdomains: subdomains,
		style: 'default',
		format: 'image/png',
		tilingScheme: new Cesium.WebMercatorTilingScheme(),
		show: false,
	});

	viewer.imageryLayers.addImageryProvider(wmtMap);

	viewer.scene.globe.depthTestAgainstTerrain = true;
	viewer.cesiumWidget.creditContainer.style.display = 'none';
	viewer.scene.screenSpaceCameraController.minimumZoomDistance = 60;
	viewer.scene.screenSpaceCameraController.maximumZoomDistance = 9000000;
	Compass(viewer);
	window.viewer = viewer;
	viewer.scene.postProcessStages.fxaa.enabled = true;
	viewer.scene.screenSpaceCameraController.zoomEventTypes = [Cesium.CameraEventType.WHEEL, Cesium.CameraEventType.PINCH];
	viewer.scene.screenSpaceCameraController.tiltEventTypes = [Cesium.CameraEventType.PINCH, Cesium.CameraEventType.RIGHT_DRAG];

	viewer.camera.flyTo({
		// fromDegrees()方法，将经纬度和高程转换为世界坐标
		destination: Cesium.Cartesian3.fromDegrees(112.67377, 22.387077, 15000.0),
		orientation: {
			// 指向
			heading: Cesium.Math.toRadians(0, 0),
			// 视角
			pitch: Cesium.Math.toRadians(-90),
			roll: 0.0,
		},
	});
	mapResize();
};
// 创建 ResizeObserver 实例
const mapResize = () => {
	// 获取 Cesium 的画布
	const cesiumCanvas = document.querySelector('#cesiumContainer canvas');
	const header = document.querySelector('.layout-header');

	// // 设置 Cesium 画布的大小
	// cesiumCanvas.style.width = width + 'px';
	cesiumCanvas.style.height = document.body.clientHeight - header.offsetHeight + 'px';

	// 调整 Cesium 的场景大小
	viewer.resize();
};

// 监听路由变化，防止 tagsView 多标签时，切换动画消失
// https://toscode.gitee.com/lyt-top/vue-next-admin/pulls/38/files
watch(
	() => route.fullPath,
	() => {
		state.refreshRouterViewKey = decodeURI(route.fullPath);
	},
	{
		immediate: true,
	}
);
</script>
