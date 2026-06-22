<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-deviceHms-search mb15">
                        <el-input v-model="state.tableData.param.hmsId" placeholder="请输入uuid" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.tid" placeholder="请输入The tid when the device reports the hms message." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.bid" placeholder="请输入The bid when the device reports the hms message." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.sn" placeholder="请输入Which device reported the message." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.level" placeholder="请选择hms level. 0" class="ml10 search-input" clearable>
                        </el-select>
                        <el-select v-model="state.tableData.param.module" placeholder="请选择Which module's message. 0" class="ml10 search-input" clearable>
                        </el-select>
                        <el-input v-model="state.tableData.param.hmsKey" placeholder="请输入The key of the hms message, according to which the message text is obtained." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.messageZh" placeholder="请输入Chinese message." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.messageEn" placeholder="请输入English message." class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:devicehms:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="hmsId" label="uuid" show-overflow-tooltip></el-table-column>
                <el-table-column prop="tid" label="The tid when the device reports the hms message." show-overflow-tooltip></el-table-column>
                <el-table-column prop="bid" label="The bid when the device reports the hms message." show-overflow-tooltip></el-table-column>
                <el-table-column prop="sn" label="Which device reported the message." show-overflow-tooltip></el-table-column>
                <el-table-column prop="level" label="hms level. 0" :formatter="(row:any)=>{return proxy.selectDictLabel( notice; 1,row.level)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="module" label="Which module's message. 0" :formatter="(row:any)=>{return proxy.selectDictLabel( flight task; 1,row.module)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="hmsKey" label="The key of the hms message, according to which the message text is obtained." show-overflow-tooltip></el-table-column>
                <el-table-column prop="messageZh" label="Chinese message." show-overflow-tooltip></el-table-column>
                <el-table-column prop="messageEn" label="English message." show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:devicehms:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:devicehms:delete'" content="删除" placement="top">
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
        <DeviceHmsDialog ref="deviceHmsDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneDeviceHms">
    import { deviceHmsApi } from '/@/api/drone/devicehms';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const DeviceHmsDialog = defineAsyncComponent(() => import('/@/views/drone/devicehms/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const deviceHmsDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                hmsId: null,
                tid: null,
                bid: null,
                sn: null,
                level: null,
                module: null,
                hmsKey: null,
                messageZh: null,
                messageEn: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            hmsId: null,
            tid: null,
            bid: null,
            sn: null,
            level: null,
            module: null,
            hmsKey: null,
            messageZh: null,
            messageEn: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        deviceHmsApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        deviceHmsDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: DeviceHmsType) => {
        row = JSON.parse(JSON.stringify(row))
        deviceHmsDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: DeviceHmsType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            deviceHmsApi().del(row.id).then(() => {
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