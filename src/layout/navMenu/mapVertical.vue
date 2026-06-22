<template>
	<el-menu
    :collapse="true"
        mode="vertical"
		router
		class="mapMenu" @select="clickShowMapMain">
		<template v-for="val in menuLists">
			<el-sub-menu :index="val.path" v-if="val.children && val.children.length > 0" :key="val.path">
				<template #title>
					<SvgIcon :name="val.meta.icon" />
					<span>{{ $t(val.meta.title) }}</span>
				</template>
				<SubItem :chil="val.children" />
			</el-sub-menu>
			<template v-else>
				<el-menu-item class="el-sub-menu__title" :index="val.path" :key="val.path">
					<SvgIcon :name="val.meta.icon" />
					<template #title v-if="!val.meta.isLink || (val.meta.isLink && val.meta.isIframe)">
						<span>{{ $t(val.meta.title) }}</span>
					</template>
				</el-menu-item>
			</template>
		</template>
	</el-menu>
</template>

<script setup lang="ts" name="mapnavMenuVertical">
import { defineAsyncComponent, computed, onMounted } from 'vue';
import { RouteRecordRaw } from 'vue-router';

// 引入组件
const SubItem = defineAsyncComponent(() => import('/@/layout/navMenu/mapSubItem.vue'));

// 定义父组件传过来的值
const props = defineProps({
	// 菜单列表
	menuList: {
		type: Array<RouteRecordRaw>,
		default: () => [],
	},
});

const showParentMain = defineEmits(['showMapMain'])

// 获取父级菜单数据
const menuLists = computed(() => {
	return <RouteItems>props.menuList;
});
const clickShowMapMain = () => {
	showParentMain('showMapMain', true)
}
// 页面加载时
onMounted(() => {
});
</script>
<style lang="scss">
.el-menu--collapse {
    width: 54px !important;
}
.el-sub-menu__title {
    display: flex;
    align-items: center;
    height: var(--el-menu-item-height);
    line-height: var(--el-menu-item-height);
    font-size: var(--el-menu-item-font-size);
    color: var(--el-menu-text-color);
    padding: 0 16px;
    list-style: none;
    cursor: pointer;
    position: relative;
    transition: border-color var(--el-transition-duration),background-color var(--el-transition-duration),color var(--el-transition-duration);
    box-sizing: border-box;
    white-space: nowrap;
}
.el-menu-item .el-menu-tooltip__trigger {
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    width: 100%;
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    padding: 0 16px;
}
.el-menu-item .iconfont, .el-sub-menu .iconfont, .el-menu-item .fa, .el-sub-menu .fa {
    font-size: 20px !important;
    display: inline-block;
    vertical-align: middle;
    margin-right: 5px;
    width: 24px;
    text-align: center;
    justify-content: center;
}
</style>