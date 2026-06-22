<template>
	<div class="table-body-container layout-padding">
		<el-card shadow="hover" class="layout-padding-auto">
			<div class="system-user-search mb15">
				<el-input size="default" v-model="state.tableData.param.label" placeholder="请输入字典名称" class="ml10 search-input"> </el-input>

				<el-select v-model="state.tableData.param.type" placeholder="请选择字典类型" clearable class="ml10 search-input">
								<el-option v-for="dict in listType" :key="dict.id" :label="dict.label" :value="dict.value"> </el-option>
							</el-select>
				<el-button size="default" @click="getTableData" type="primary" class="ml10">
					<el-icon>
						<ele-Search />
					</el-icon>
					查询
				</el-button>
				<el-button size="default" type="success" class="ml10" @click="onOpenAdd(state.add, null)">
					<el-icon>
						<ele-FolderAdd />
					</el-icon>
					新增字典
				</el-button>
			</div>
			<el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
				<el-table-column prop="label" label="字典名称" show-overflow-tooltip></el-table-column>
				<el-table-column prop="value" label="字典值" show-overflow-tooltip></el-table-column>
				<el-table-column prop="type" label="字典类型" show-overflow-tooltip></el-table-column>
				<el-table-column prop="status" label="字典状态" show-overflow-tooltip>
					<template #default="scope">
						<el-tag type="success" v-if="scope.row.status">启用</el-tag>
						<el-tag type="info" v-else>禁用</el-tag>
					</template>
				</el-table-column>
				<el-table-column prop="typeCn" label="字典描述" show-overflow-tooltip></el-table-column>
				<el-table-column label="操作" width="150">
					<template #default="scope">
						<el-button size="small" text type="primary" @click="onOpenAdd(state.add, scope.row)">新增</el-button>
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
		<DicDialog ref="dicDialogRef" @refresh="getTableData()" />
	</div>
</template>

<script setup lang="ts" name="systemDic">
import { dictApi } from '/@/api/system/dict';
import constConfig from '/@/utils/constConfig';

// 引入组件
const DicDialog = defineAsyncComponent(() => import('/@/views/system/dict/dialog.vue'));

const listType = ref<any>();
// 定义变量内容
const dicDialogRef = ref();
const state = reactive({
	tableData: {
		data: [],
		total: 0,
		loading: false,
		param: {
			label:'',
			type:'',
			...constConfig.pageModel,
		},
	},
	formData: {
		label: '', 
		value: '', 
		status: '0', 
		type:'',
		typeCn: '', // 字典描述
		sort: 50
	},
	...constConfig.dialogType
});

// 初始化表格数据
const getTableData = () => {
	state.tableData.loading = true;
	dictApi().page(state.tableData.param).then(res=>{
		state.tableData.data = res.data.records??[];
		state.tableData.total = res.data.total;
		state.tableData.loading = false;
	})
};
// 打开新增字典弹窗
const onOpenAdd = (type: string, row: RowDicType) => {
	if (row) {
		row = JSON.parse(JSON.stringify(row))
		row.id=''
		row.label=''
		row.value=''
	} else {
		row = JSON.parse(JSON.stringify(state.formData));
	}
	dicDialogRef.value.openDialog(type, row);
};
// 打开修改字典弹窗
const onOpenEdit = (type: string, row: RowDicType) => {
	row = JSON.parse(JSON.stringify(row))
	dicDialogRef.value.openDialog(type, row);
};
// 删除字典
const onRowDel = (row: RowDicType) => {
	ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
		confirmButtonText: '确认',
		cancelButtonText: '取消',
		type: 'warning',
	}).then(() => {
			dictApi().del(row.id).then(() => {
				getTableData();
			})
		})
		.catch(() => {});
};
// 页面加载时
onMounted(() => {
	getTableData();
	dictApi().listType().then(res => {
		listType.value = res.data;
	})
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