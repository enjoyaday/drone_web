<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-devicePayload-search mb15">
                        <el-input v-model="state.tableData.param.payloadSn" placeholder="请输入The sn of the device payload." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.payloadName" placeholder="请输入model of the payload. This parameter corresponds to the device name in the device dictionary table." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.payloadType" placeholder="请输入This parameter corresponds to the device type in the device dictionary table." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.subType" placeholder="请输入This parameter corresponds to the sub type in the device dictionary table." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.firmwareVersion" placeholder="请输入firmware version of the device payload" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.payloadIndex" placeholder="请输入The location of the payload on the device." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.deviceSn" placeholder="请输入Which device the current payload belongs to." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.payloadDesc" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.controlSource" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:devicepayload:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="payloadSn" label="The sn of the device payload." show-overflow-tooltip></el-table-column>
                <el-table-column prop="payloadName" label="model of the payload. This parameter corresponds to the device name in the device dictionary table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="payloadType" label="This parameter corresponds to the device type in the device dictionary table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="subType" label="This parameter corresponds to the sub type in the device dictionary table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="firmwareVersion" label="firmware version of the device payload" show-overflow-tooltip></el-table-column>
                <el-table-column prop="payloadIndex" label="The location of the payload on the device." show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceSn" label="Which device the current payload belongs to." show-overflow-tooltip></el-table-column>
                <el-table-column prop="payloadDesc" label="" show-overflow-tooltip></el-table-column>
                <el-table-column prop="controlSource" label="" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:devicepayload:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:devicepayload:delete'" content="删除" placement="top">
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
        <DevicePayloadDialog ref="devicePayloadDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneDevicePayload">
    import { devicePayloadApi } from '/@/api/drone/devicepayload';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const DevicePayloadDialog = defineAsyncComponent(() => import('/@/views/drone/devicepayload/dialog.vue'));

    // 定义变量内容
    const devicePayloadDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                payloadSn: null,
                payloadName: null,
                payloadType: null,
                subType: null,
                firmwareVersion: null,
                payloadIndex: null,
                deviceSn: null,
                payloadDesc: null,
                controlSource: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            payloadSn: null,
            payloadName: null,
            payloadType: null,
            subType: null,
            firmwareVersion: null,
            payloadIndex: null,
            deviceSn: null,
            payloadDesc: null,
            controlSource: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        devicePayloadApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        devicePayloadDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: DevicePayloadType) => {
        row = JSON.parse(JSON.stringify(row))
        devicePayloadDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: DevicePayloadType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            devicePayloadApi().del(row.id).then(() => {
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