<template>
	<div class="table-body-container layout-padding">
		<el-card shadow="hover" class="layout-padding-auto">
			<div class="system-user-search mb15">
				<el-button size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
					<el-icon>
						<ele-FolderAdd />
					</el-icon>
					新增参数配置
				</el-button>
			</div>
			<el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
				<el-table-column prop="name" label="名称" show-overflow-tooltip></el-table-column>
				<el-table-column prop="key" label="键名" show-overflow-tooltip></el-table-column>
				<el-table-column prop="value" label="键值" show-overflow-tooltip></el-table-column>
				<el-table-column prop="type" label="系统内置" show-overflow-tooltip>
					<template #default="scope">
						<el-tag type="success" v-if="scope.row.type">否</el-tag>
						<el-tag type="info" v-else>是</el-tag>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="100">
					<template #default="scope">
						<el-button size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)">修改</el-button>
						<el-button size="small" text type="primary" @click="onRowDel(scope.row)">删除</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination
                v-show="state.tableData.total>0"
                :total="state.tableData.total"
                v-model:page="state.tableData.param.current"
                v-model:limit="state.tableData.param.size"
                @pagination="getTableData"
            />
		</el-card>
		<ConfigDialog ref="configDialogRef" @refresh="getTableData()" />
	</div>
</template>

<script setup lang="ts" name="systemConfig">
import { configApi } from '/@/api/system/config';
import constConfig from '/@/utils/constConfig';

// 引入组件
const ConfigDialog = defineAsyncComponent(() => import('/@/views/system/config/dialog.vue'));

// 定义变量内容
const configDialogRef = ref();
const state = reactive({
	tableData: {
		data: [],
		total: 0,
		loading: false,
		param: {
			name:'',
			...constConfig.pageModel,
		},
	},
	formData: {
		name: '', 
		key: '', 
		value: '', 
		type: '0'
	},
	...constConfig.dialogType
});

// 初始化表格数据
const getTableData = () => {
	state.tableData.loading = true;
	configApi().page(state.tableData.param).then(res=>{
		state.tableData.data = res.data.records??[];
		state.tableData.total = res.data.total;
		state.tableData.loading = false;
	})
};
// 打开新增参数配置弹窗
const onOpenAdd = (type: string) => {
	let row = JSON.parse(JSON.stringify(state.formData));
	configDialogRef.value.openDialog(type, row);
};
// 打开修改参数配置弹窗
const onOpenEdit = (type: string, row: ConfigType) => {
	row = JSON.parse(JSON.stringify(row))
	configDialogRef.value.openDialog(type, row);
};
// 删除参数配置
const onRowDel = (row: ConfigType) => {
	ElMessageBox.confirm(`${constConfig.delString.tip1 + row.name + constConfig.delString.tip2}`, '提示', {
		confirmButtonText: '确认',
		cancelButtonText: '取消',
		type: 'warning',
	}).then(() => {
		configApi().del(row.id).then(() => {
				getTableData();
			})
		})
		.catch(() => {});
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