<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-deviceFirmware-search mb15">
                        <el-input v-model="state.tableData.param.firmwareId" placeholder="请输入uuid" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.fileName" placeholder="请输入The file name of the firmware package, including the file suffix" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.firmwareVersion" placeholder="请输入It needs to be formatted according to the official firmware version. 00.00.0000" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.objectKey" placeholder="请输入The object key of the firmware package in the bucket." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.fileSize" placeholder="请输入The size of the firmware package." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.fileMd5" placeholder="请输入The md5 of the firmware package." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.workspaceId" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.releaseNote" placeholder="请输入The release note of the firmware package." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.releaseDate" placeholder="请输入The release date of the firmware package." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.userName" placeholder="请输入The name of the creator." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.status" placeholder="请选择Availability of the firmware package. 1" class="ml10 search-input" clearable>
                        </el-select>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:devicefirmware:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="firmwareId" label="uuid" show-overflow-tooltip></el-table-column>
                <el-table-column prop="fileName" label="The file name of the firmware package, including the file suffix" show-overflow-tooltip></el-table-column>
                <el-table-column prop="firmwareVersion" label="It needs to be formatted according to the official firmware version. 00.00.0000" show-overflow-tooltip></el-table-column>
                <el-table-column prop="objectKey" label="The object key of the firmware package in the bucket." show-overflow-tooltip></el-table-column>
                <el-table-column prop="fileSize" label="The size of the firmware package." show-overflow-tooltip></el-table-column>
                <el-table-column prop="fileMd5" label="The md5 of the firmware package." show-overflow-tooltip></el-table-column>
                <el-table-column prop="workspaceId" label="" show-overflow-tooltip></el-table-column>
                <el-table-column prop="releaseNote" label="The release note of the firmware package." show-overflow-tooltip></el-table-column>
                <el-table-column prop="releaseDate" label="The release date of the firmware package." show-overflow-tooltip></el-table-column>
                <el-table-column prop="userName" label="The name of the creator." show-overflow-tooltip></el-table-column>
                <el-table-column prop="status" label="Availability of the firmware package. 1" :formatter="(row:any)=>{return proxy.selectDictLabel( available; 0,row.status)}" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:devicefirmware:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:devicefirmware:delete'" content="删除" placement="top">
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
        <DeviceFirmwareDialog ref="deviceFirmwareDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneDeviceFirmware">
    import { deviceFirmwareApi } from '/@/api/drone/devicefirmware';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const DeviceFirmwareDialog = defineAsyncComponent(() => import('/@/views/drone/devicefirmware/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const deviceFirmwareDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                firmwareId: null,
                fileName: null,
                firmwareVersion: null,
                objectKey: null,
                fileSize: null,
                fileMd5: null,
                workspaceId: null,
                releaseNote: null,
                releaseDate: null,
                userName: null,
                status: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            firmwareId: null,
            fileName: null,
            firmwareVersion: null,
            objectKey: null,
            fileSize: null,
            fileMd5: null,
            workspaceId: null,
            releaseNote: null,
            releaseDate: null,
            userName: null,
            status: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        deviceFirmwareApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        deviceFirmwareDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: DeviceFirmwareType) => {
        row = JSON.parse(JSON.stringify(row))
        deviceFirmwareDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: DeviceFirmwareType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            deviceFirmwareApi().del(row.id).then(() => {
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