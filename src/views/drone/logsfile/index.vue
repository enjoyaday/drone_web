<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-logsFile-search mb15">
                        <el-input v-model="state.tableData.param.fileId" placeholder="请输入uuid" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.name" placeholder="请输入The name of the file in the bucket." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.size" placeholder="请输入file size" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.logsId" placeholder="请输入The logs_id in the manage_device_logs table." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.deviceSn" placeholder="请输入The sn of the device." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.fingerprint" placeholder="请输入file fingerprint" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.objectKey" placeholder="请输入The key of the file in the bucket." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.status" placeholder="请选择Whether the upload was successful. 1" class="ml10 search-input" clearable>
                        </el-select>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:logsfile:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="fileId" label="uuid" show-overflow-tooltip></el-table-column>
                <el-table-column prop="name" label="The name of the file in the bucket." show-overflow-tooltip></el-table-column>
                <el-table-column prop="size" label="file size" show-overflow-tooltip></el-table-column>
                <el-table-column prop="logsId" label="The logs_id in the manage_device_logs table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceSn" label="The sn of the device." show-overflow-tooltip></el-table-column>
                <el-table-column prop="fingerprint" label="file fingerprint" show-overflow-tooltip></el-table-column>
                <el-table-column prop="objectKey" label="The key of the file in the bucket." show-overflow-tooltip></el-table-column>
                <el-table-column prop="status" label="Whether the upload was successful. 1" :formatter="(row:any)=>{return proxy.selectDictLabel( success; 0,row.status)}" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:logsfile:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:logsfile:delete'" content="删除" placement="top">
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
        <LogsFileDialog ref="logsFileDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneLogsFile">
    import { logsFileApi } from '/@/api/drone/logsfile';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const LogsFileDialog = defineAsyncComponent(() => import('/@/views/drone/logsfile/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const logsFileDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                fileId: null,
                name: null,
                size: null,
                logsId: null,
                deviceSn: null,
                fingerprint: null,
                objectKey: null,
                status: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            fileId: null,
            name: null,
            size: null,
            logsId: null,
            deviceSn: null,
            fingerprint: null,
            objectKey: null,
            status: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        logsFileApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        logsFileDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: LogsFileType) => {
        row = JSON.parse(JSON.stringify(row))
        logsFileDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: LogsFileType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            logsFileApi().del(row.id).then(() => {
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