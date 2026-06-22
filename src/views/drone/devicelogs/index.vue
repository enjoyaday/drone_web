<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-deviceLogs-search mb15">
                        <el-input v-model="state.tableData.param.logsId" placeholder="请输入uuid" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.username" placeholder="请输入The name of the creator." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.deviceSn" placeholder="请输入The sn of the device." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.logsInfo" placeholder="请输入A description of the log issue." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.happenTime" placeholder="请输入The time when the logging problem occurred." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.status" placeholder="请选择1" class="ml10 search-input" clearable>
                        </el-select>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:devicelogs:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="logsId" label="uuid" show-overflow-tooltip></el-table-column>
                <el-table-column prop="username" label="The name of the creator." show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceSn" label="The sn of the device." show-overflow-tooltip></el-table-column>
                <el-table-column prop="logsInfo" label="A description of the log issue." show-overflow-tooltip></el-table-column>
                <el-table-column prop="happenTime" label="The time when the logging problem occurred." show-overflow-tooltip></el-table-column>
                <el-table-column prop="status" label="1" :formatter="(row:any)=>{return proxy.selectDictLabel( uploading; 2,row.status)}" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:devicelogs:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:devicelogs:delete'" content="删除" placement="top">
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
        <DeviceLogsDialog ref="deviceLogsDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneDeviceLogs">
    import { deviceLogsApi } from '/@/api/drone/devicelogs';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const DeviceLogsDialog = defineAsyncComponent(() => import('/@/views/drone/devicelogs/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const deviceLogsDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                logsId: null,
                username: null,
                deviceSn: null,
                logsInfo: null,
                happenTime: null,
                status: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            logsId: null,
            username: null,
            deviceSn: null,
            logsInfo: null,
            happenTime: null,
            status: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        deviceLogsApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        deviceLogsDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: DeviceLogsType) => {
        row = JSON.parse(JSON.stringify(row))
        deviceLogsDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: DeviceLogsType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            deviceLogsApi().del(row.id).then(() => {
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