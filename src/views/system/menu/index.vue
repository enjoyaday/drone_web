<template>
	<div class="table-body-container layout-padding">
		<el-card shadow="hover" class="layout-padding-auto">
			<div class="system-menu-search mb15">
				<el-button size="default" type="success" class="ml10" @click="onOpenAddMenu(state.add)">
					<el-icon>
						<ele-FolderAdd />
					</el-icon>
					新增菜单
				</el-button>
			</div>
			<el-table
				:data="state.tableData.data"
				v-loading="state.tableData.loading"
				style="width: 100%"
				row-key="id"
				:tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
			>
				<el-table-column label="菜单名称" show-overflow-tooltip>
					<template #default="scope">
						<SvgIcon :name="scope.row.menuIcon" />
						<span class="ml10">{{ $t(scope.row.title) }}</span>
					</template>
				</el-table-column>
				<el-table-column label="路由路径" show-overflow-tooltip>
					<template #default="scope">
						<span>{{ scope.row.routePath }}</span>
					</template>
				</el-table-column>
				<el-table-column label="组件路径" show-overflow-tooltip>
					<template #default="scope">
						<span>{{ scope.row.vuePath }}</span>
					</template>
				</el-table-column>
				<el-table-column label="权限标识" show-overflow-tooltip>
					<template #default="scope">
						<span>{{ scope.row.permission }}</span>
					</template>
				</el-table-column>
				<el-table-column label="排序" show-overflow-tooltip width="80">
					<template #default="scope">
						{{ scope.row.resSort }}
					</template>
				</el-table-column>
				<el-table-column label="类型" show-overflow-tooltip width="80">
					<template #default="scope">
						<el-tag type="success" size="small">{{ scope.row.type }}</el-tag>
					</template>
				</el-table-column>
				<el-table-column label="操作" show-overflow-tooltip width="140">
					<template #default="scope">
						<el-button size="small" text type="primary" @click="onOpenAddMenu(state.add)">新增</el-button>
						<el-button size="small" text type="primary" @click="onOpenEditMenu(state.edit, scope.row)">修改</el-button>
						<el-button size="small" text type="primary" @click="onTabelRowDel(scope.row)">删除</el-button>
					</template>
				</el-table-column>
			</el-table>
		</el-card>
		<MenuDialog ref="menuDialogRef" @refresh="getTableData()" />
	</div>
</template>

<script setup lang="ts" name="systemMenu">
import { RouteRecordRaw } from 'vue-router';
import { menuApi } from '/@/api/system/menu/index';
import { setBackEndControlRefreshRoutes } from "/@/router/backEnd";
import constConfig from "/@/utils/constConfig"

// 引入组件
const MenuDialog = defineAsyncComponent(() => import('/@/views/system/menu/dialog.vue'));

// 定义变量内容
const menuDialogRef = ref();
const state = reactive({
	tableData: {
		data: [] as RouteRecordRaw[],
		loading: true,
	},
	formData: {
		componentName: "",
		httpMethod: "",
		id: "",
		menuCacheFlag: "0",
		menuExtFlag: "0",
		menuHiddenFlag: "0",
		menuIcon: "",
		parentId: "0",
		permission: "",
		resSort: 100,
		resStatus: "0",
		routePath: "",
		title: "",
		type: "2",
		vuePath: ""
	},
	...constConfig.dialogType
});

// 获取路由数据，真实请从接口获取
const getTableData = () => {
	state.tableData.loading = true;
	menuApi().getMenuListTree().then(res=>{
		state.tableData.data = res.data;
		state.tableData.loading = false;
	})
};
// 打开新增菜单弹窗
const onOpenAddMenu = (type: string) => {
	let row = JSON.parse(JSON.stringify(state.formData));
	menuDialogRef.value.openDialog(type, row);
};
// 打开编辑菜单弹窗
const onOpenEditMenu = (type: string, row: MenuType) => {
	row = JSON.parse(JSON.stringify(row))
	row.children = ''
	menuDialogRef.value.openDialog(type, row);
};
// 删除当前行
const onTabelRowDel = (row: MenuType) => {
	ElMessageBox.confirm(`${constConfig.delString.tip1 + row.title + constConfig.delString.tip2}`, '提示', {
		confirmButtonText: '删除',
		cancelButtonText: '取消',
		type: 'warning',
	}).then(() => {
		menuApi().del(row.id).then(() => {
			getTableData();
			setBackEndControlRefreshRoutes() // 刷新菜单，未进行后端接口测试
		})
			
	}).catch(() => {});
};
// 页面加载时
onMounted(() => {
	getTableData();
});
</script>
<style scoped lang="scss">
.table-body-container {
	:deep(.el-card__body) {
		display: flex;
		flex-direction: column;
		flex: 1;
		overflow: auto;
		.el-table {
			flex: 1;
		}
	}
}
</style>