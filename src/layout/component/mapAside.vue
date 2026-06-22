<template>
	<Vertical :menuList="state.menuList" @showMapMain="childClick" />
</template>

<script setup lang="ts" name="mapLayoutAside">
import { defineAsyncComponent, reactive, onBeforeMount } from 'vue';
import { storeToRefs } from 'pinia';
import { useRoutesList } from '/@/stores/routesList';
import mittBus from '/@/utils/mitt';

// 引入组件
const Vertical = defineAsyncComponent(() => import('/@/layout/navMenu/mapVertical.vue'));

// 定义变量内容
const stores = useRoutesList();
const { routesList } = storeToRefs(stores);
const state = reactive<AsideState>({
	menuList: [],
	clientWidth: 0,
});

const showParentMain = defineEmits(['showMapMain'])
const childClick = (childVal:boolean) => {
	showParentMain('showMapMain', childVal)
}
// 设置/过滤路由（非静态路由/是否显示在菜单中）
const setFilterRoutes = () => {
	state.menuList = filterRoutesFun(routesList.value);
};
// 路由过滤递归函数
const filterRoutesFun = <T extends RouteItem>(arr: T[]): T[] => {
	return arr
		.filter((item: T) => !item.meta?.isHide)
		.map((item: T) => {
			item = Object.assign({}, item);
			if (item.children) item.children = filterRoutesFun(item.children);
			return item;
		});
};
// 页面加载前
onBeforeMount(() => {
	setFilterRoutes();
	// 此界面不需要取消监听(mittBus.off('setSendColumnsChildren))
	// 因为切换布局时有的监听需要使用，取消了监听，某些操作将不生效
	mittBus.on('setSendColumnsChildren', (res: MittMenu) => {
		state.menuList = res.children;
	});
	// 开启经典布局分割菜单时，重新处理菜单数据
	mittBus.on('getBreadcrumbIndexSetFilterRoutes', () => {
		setFilterRoutes();
	});
});
</script>
