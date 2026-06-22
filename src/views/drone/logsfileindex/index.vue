<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-logsFileIndex-search mb15">
                        <el-input v-model="state.tableData.param.bootIndex" placeholder="请输入The file index reported by the dock." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.fileId" placeholder="请输入The file_id in the logs_file table." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.startTime" placeholder="请输入The file start time reported by the dock." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.endTime" placeholder="请输入The file end time reported by the dock." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.size" placeholder="请输入The file size reported by the dock." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.deviceSn" placeholder="请输入The sn of the device." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.domain" placeholder="请输入This parameter corresponds to the domain in the device dictionary table." class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:logsfileindex:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="bootIndex" label="The file index reported by the dock." show-overflow-tooltip></el-table-column>
                <el-table-column prop="fileId" label="The file_id in the logs_file table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="startTime" label="The file start time reported by the dock." show-overflow-tooltip></el-table-column>
                <el-table-column prop="endTime" label="The file end time reported by the dock." show-overflow-tooltip></el-table-column>
                <el-table-column prop="size" label="The file size reported by the dock." show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceSn" label="The sn of the device." show-overflow-tooltip></el-table-column>
                <el-table-column prop="domain" label="This parameter corresponds to the domain in the device dictionary table." show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:logsfileindex:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:logsfileindex:delete'" content="删除" placement="top">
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
        <LogsFileIndexDialog ref="logsFileIndexDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneLogsFileIndex">
    import { logsFileIndexApi } from '/@/api/drone/logsfileindex';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const LogsFileIndexDialog = defineAsyncComponent(() => import('/@/views/drone/logsfileindex/dialog.vue'));

    // 定义变量内容
    const logsFileIndexDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                bootIndex: null,
                fileId: null,
                startTime: null,
                endTime: null,
                size: null,
                deviceSn: null,
                domain: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            bootIndex: null,
            fileId: null,
            startTime: null,
            endTime: null,
            size: null,
            deviceSn: null,
            domain: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        logsFileIndexApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        logsFileIndexDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: LogsFileIndexType) => {
        row = JSON.parse(JSON.stringify(row))
        logsFileIndexDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: LogsFileIndexType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            logsFileIndexApi().del(row.id).then(() => {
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