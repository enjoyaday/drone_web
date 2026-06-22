<template>
	<div class="table-body-container layout-padding">
		<el-card shadow="hover" class="layout-padding-auto">
			<div class="system-user-search mb15">
				<el-input size="default" v-model="state.tableData.param.username" placeholder="请输入用户名称" class="ml10 search-input"> </el-input>
				<el-button size="default" @click="getTableData" type="primary" class="ml10">
					<el-icon>
						<ele-Search />
					</el-icon>
					查询
				</el-button>
				<el-button  icon="DocumentAdd" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
					新增用户
				</el-button>
			</div>
			<el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
				<el-table-column prop="username" label="账户名称" show-overflow-tooltip></el-table-column>
				<el-table-column prop="nickName" label="用户昵称" show-overflow-tooltip></el-table-column>
				<!-- <el-table-column prop="regionId" label="所属辖区" :formatter="(row:any)=>{return proxy.selectDictLabel(regionDict,row.regionId)}" show-overflow-tooltip></el-table-column> -->
				<el-table-column prop="phone" label="手机号" show-overflow-tooltip></el-table-column>
				<el-table-column prop="createDate" label="登陆时间" show-overflow-tooltip></el-table-column>
				<el-table-column prop="status" label="用户状态" show-overflow-tooltip>
					<template #default="scope">
						<el-tag type="success" v-if="scope.row.status">启用</el-tag>
						<el-tag type="info" v-else>禁用</el-tag>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="100">
					<template #default="scope">
						<el-button size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"
							>修改</el-button
						>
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
		<UserDialog ref="userDialogRef" :sex-data="sex" :type-data="user_type" :region-dict="regionDict" @refresh="getTableData()" />
	</div>
</template>

<script setup lang="ts" name="systemUser">
import { userApi } from '/@/api/system/user';
import constConfig from '/@/utils/constConfig';
import { gmregionApi } from '/@/api/biz/base/region';

// 引入组件
const UserDialog = defineAsyncComponent(() => import('/@/views/system/user/dialog.vue'));

// 定义变量内容
const { proxy } = <any>getCurrentInstance();
const { sex, user_type } = proxy.useDict('sex','user_type');
const userDialogRef = ref();
const regionDict = ref([]);

const state = reactive({
	tableData: {
		data: [],
		total: 0,
		loading: false,
		param: {
			username:'',
			...constConfig.pageModel,
		},
	},
	formData: {
		username: '', // 账户名称
		nickName: '', // 用户昵称
		deptId: '', // 部门
		phone: '', // 手机号
		email: '', // 邮箱
		sex: '', // 性别
		status: '0', // 用户状态
		postIds: [],
        roleIds: []
	},
	...constConfig.dialogType
});

// 初始化表格数据
const getTableData = () => {
	state.tableData.loading = true;
	userApi().page(state.tableData.param).then(res=>{
		state.tableData.data = res.data.records??[];
		state.tableData.total = res.data.total;
		state.tableData.loading = false;
	})
};
// 打开新增用户弹窗
const onOpenAdd = (type: string) => {
	let row = JSON.parse(JSON.stringify(state.formData));
	userDialogRef.value.openDialog(type, row);
};
// 打开修改用户弹窗
const onOpenEdit = (type: string, row: RowUserType) => {
	row = JSON.parse(JSON.stringify(row))
	userDialogRef.value.openDialog(type, row);
};
// 删除用户
const onRowDel = (row: RowUserType) => {
	ElMessageBox.confirm(`${constConfig.delString.tip1 + row.username + constConfig.delString.tip2}`, '提示', {
		confirmButtonText: '确认',
		cancelButtonText: '取消',
		type: 'warning',
	}).then(() => {
		userApi().del(row.id).then(() => {
				getTableData();
			})
		})
		.catch(() => {});
};
// 页面加载时
onMounted(() => {
	getTableData();
	// gmregionApi().dictRegion().then(res => {
    //         regionDict.value = res.data;
    //     });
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
