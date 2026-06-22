<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-device-search mb15">
                        <el-input v-model="state.tableData.param.deviceSn" placeholder="请输入dock, drone, remote control" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.deviceName" placeholder="请输入model of the device. This parameter corresponds to the device name in the device dictionary table." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.userId" placeholder="请输入The account used when the device was bound." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.nickname" placeholder="请输入custom name of the device" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.workspaceId" placeholder="请输入The workspace to which the current device belongs." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.deviceType" placeholder="请输入This parameter corresponds to the device type in the device dictionary table." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.subType" placeholder="请输入This parameter corresponds to the sub type in the device dictionary table." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.domain" placeholder="请输入This parameter corresponds to the domain in the device dictionary table." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.firmwareVersion" placeholder="请输入firmware version of the device" class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.compatibleStatus" placeholder="请选择1" class="ml10 search-input" clearable>
                        </el-select>
                        <el-input v-model="state.tableData.param.version" placeholder="请输入version of the protocol. This field is currently not useful." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.deviceIndex" placeholder="请输入Control of the drone, A control or B control." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.childSn" placeholder="请输入The device controlled by the gateway." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.boundTime" placeholder="请输入The time when the device is bound to the workspace." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.boundStatus" placeholder="请选择The status when the device is bound to the workspace. 1" class="ml10 search-input" clearable>
                        </el-select>
                        <el-input v-model="state.tableData.param.loginTime" placeholder="请输入The time of the last device login." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.deviceDesc" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.urlNormal" placeholder="请输入The icon displayed on the remote control." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.urlSelect" placeholder="请输入The icon displayed on the remote control when it is selected." class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:device:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="deviceSn" label="dock, drone, remote control" show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceName" label="model of the device. This parameter corresponds to the device name in the device dictionary table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="userId" label="The account used when the device was bound." show-overflow-tooltip></el-table-column>
                <el-table-column prop="nickname" label="custom name of the device" show-overflow-tooltip></el-table-column>
                <el-table-column prop="workspaceId" label="The workspace to which the current device belongs." show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceType" label="This parameter corresponds to the device type in the device dictionary table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="subType" label="This parameter corresponds to the sub type in the device dictionary table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="domain" label="This parameter corresponds to the domain in the device dictionary table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="firmwareVersion" label="firmware version of the device" show-overflow-tooltip></el-table-column>
                <el-table-column prop="compatibleStatus" label="1" show-overflow-tooltip></el-table-column>
                <el-table-column prop="version" label="version of the protocol. This field is currently not useful." show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceIndex" label="Control of the drone, A control or B control." show-overflow-tooltip></el-table-column>
                <el-table-column prop="childSn" label="The device controlled by the gateway." show-overflow-tooltip></el-table-column>
                <el-table-column prop="boundTime" label="The time when the device is bound to the workspace." show-overflow-tooltip></el-table-column>
                <el-table-column prop="boundStatus" label="The status when the device is bound to the workspace. 1"  show-overflow-tooltip></el-table-column>
                <el-table-column prop="loginTime" label="The time of the last device login." show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceDesc" label="" show-overflow-tooltip></el-table-column>
                <el-table-column prop="urlNormal" label="The icon displayed on the remote control." show-overflow-tooltip></el-table-column>
                <el-table-column prop="urlSelect" label="The icon displayed on the remote control when it is selected." show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:device:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:device:delete'" content="删除" placement="top">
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
        <DeviceDialog ref="deviceDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneDevice">
    import { deviceApi } from '/@/api/drone/device';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const DeviceDialog = defineAsyncComponent(() => import('/@/views/drone/device/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const deviceDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                deviceSn: null,
                deviceName: null,
                userId: null,
                nickname: null,
                workspaceId: null,
                deviceType: null,
                subType: null,
                domain: null,
                firmwareVersion: null,
                compatibleStatus: null,
                version: null,
                deviceIndex: null,
                childSn: null,
                boundTime: null,
                boundStatus: null,
                loginTime: null,
                deviceDesc: null,
                urlNormal: null,
                urlSelect: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            deviceSn: null,
            deviceName: null,
            userId: null,
            nickname: null,
            workspaceId: null,
            deviceType: null,
            subType: null,
            domain: null,
            firmwareVersion: null,
            compatibleStatus: null,
            version: null,
            deviceIndex: null,
            childSn: null,
            boundTime: null,
            boundStatus: null,
            loginTime: null,
            deviceDesc: null,
            urlNormal: null,
            urlSelect: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        deviceApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        deviceDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: DeviceType) => {
        row = JSON.parse(JSON.stringify(row))
        deviceDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: DeviceType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            deviceApi().del(row.id).then(() => {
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
    :deep(.el-card__body) {
        display: flex;
        flex-direction: column;
        flex: 2;
        overflow: auto;
        .el-table {
            flex: 1;
        }
    }
.layout-container .layout-padding {
    width: 300px;
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    overflow: hidden;
}
</style>