<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-mapGroup-search mb15">
                        <el-input v-model="state.tableData.param.groupId" placeholder="请输入uuid" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.groupName" placeholder="请输入The name of the group." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.groupType" placeholder="请选择The type of the group. 0" class="ml10 search-input" clearable>
                        </el-select>
                        <el-input v-model="state.tableData.param.workspaceId" placeholder="请输入The workspace_id in the manage_workspace table." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.isDistributed" placeholder="请选择element group distributed status. Only data with value 1 is displayed on the pilot map. 1" class="ml10 search-input" clearable>
                        </el-select>
                        <el-select v-model="state.tableData.param.isLock" placeholder="请选择Whether to lock. If locked, the elements under this element group cannot be deleted and modified. 1" class="ml10 search-input" clearable>
                        </el-select>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:mapgroup:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="groupId" label="uuid" show-overflow-tooltip></el-table-column>
                <el-table-column prop="groupName" label="The name of the group." show-overflow-tooltip></el-table-column>
                <el-table-column prop="groupType" label="The type of the group. 0" :formatter="(row:any)=>{return proxy.selectDictLabel( custome; 1,row.groupType)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="workspaceId" label="The workspace_id in the manage_workspace table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="isDistributed" label="element group distributed status. Only data with value 1 is displayed on the pilot map. 1" :formatter="(row:any)=>{return proxy.selectDictLabel( true; 0,row.isDistributed)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="isLock" label="Whether to lock. If locked, the elements under this element group cannot be deleted and modified. 1" :formatter="(row:any)=>{return proxy.selectDictLabel( locked; 0,row.isLock)}" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:mapgroup:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:mapgroup:delete'" content="删除" placement="top">
                            <el-button link icon="Delete" size="small" text type="primary" @click="onRowDel(scope.row)"></el-button>
                        </el-tooltip>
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
        <MapGroupDialog ref="mapGroupDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneMapGroup">
    import { mapGroupApi } from '/@/api/drone/mapgroup';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const MapGroupDialog = defineAsyncComponent(() => import('/@/views/drone/mapgroup/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const mapGroupDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                groupId: null,
                groupName: null,
                groupType: null,
                workspaceId: null,
                isDistributed: null,
                isLock: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            groupId: null,
            groupName: null,
            groupType: null,
            workspaceId: null,
            isDistributed: null,
            isLock: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        mapGroupApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        mapGroupDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: MapGroupType) => {
        row = JSON.parse(JSON.stringify(row))
        mapGroupDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: MapGroupType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            mapGroupApi().del(row.id).then(() => {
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