<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-waylineFile-search mb15">
                        <el-input v-model="state.tableData.param.name" placeholder="请输入wayline name" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.waylineId" placeholder="请输入uuid" class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.droneModelKey" placeholder="请选择device product enum. format" class="ml10 search-input" clearable>
                        </el-select>
                        <el-select v-model="state.tableData.param.payloadModelKeys" placeholder="请选择payload product enum. format" class="ml10 search-input" clearable>
                        </el-select>
                        <el-input v-model="state.tableData.param.workspaceId" placeholder="请输入Which workspace the current wayline belongs to." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.sign" placeholder="请输入The md5 of the wayline file." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.favorited" placeholder="请输入Whether the file is favorited or not." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.templateTypes" placeholder="请选择wayline file template type. 0" class="ml10 search-input" clearable>
                        </el-select>
                        <el-input v-model="state.tableData.param.objectKey" placeholder="请输入The key of the file in the bucket." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.userName" placeholder="请输入The name of the creator." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.droneSn" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.linejson" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:waylinefile:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="name" label="wayline name" show-overflow-tooltip></el-table-column>
                <el-table-column prop="waylineId" label="uuid" show-overflow-tooltip></el-table-column>
                <el-table-column prop="droneModelKey" label="device product enum. format" :formatter="(row:any)=>{return proxy.selectDictLabel( domain-device_type-sub_type,row.droneModelKey)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="payloadModelKeys" label="payload product enum. format" :formatter="(row:any)=>{return proxy.selectDictLabel( domain-device_type-sub_type,row.payloadModelKeys)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="workspaceId" label="Which workspace the current wayline belongs to." show-overflow-tooltip></el-table-column>
                <el-table-column prop="sign" label="The md5 of the wayline file." show-overflow-tooltip></el-table-column>
                <el-table-column prop="favorited" label="Whether the file is favorited or not." show-overflow-tooltip></el-table-column>
                <el-table-column prop="templateTypes" label="wayline file template type. 0" :formatter="(row:any)=>{return proxy.selectDictLabel( waypoint;,row.templateTypes)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="objectKey" label="The key of the file in the bucket." show-overflow-tooltip></el-table-column>
                <el-table-column prop="userName" label="The name of the creator." show-overflow-tooltip></el-table-column>
                <el-table-column prop="droneSn" label="" show-overflow-tooltip></el-table-column>
                <el-table-column prop="linejson" label="" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:waylinefile:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:waylinefile:delete'" content="删除" placement="top">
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
        <WaylineFileDialog ref="waylineFileDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneWaylineFile">
    import { waylineFileApi } from '/@/api/drone/waylinefile';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const WaylineFileDialog = defineAsyncComponent(() => import('/@/views/drone/waylinefile/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const waylineFileDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                name: null,
                waylineId: null,
                droneModelKey: null,
                payloadModelKeys: null,
                workspaceId: null,
                sign: null,
                favorited: null,
                templateTypes: null,
                objectKey: null,
                userName: null,
                droneSn: null,
                linejson: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            name: null,
            waylineId: null,
            droneModelKey: null,
            payloadModelKeys: null,
            workspaceId: null,
            sign: null,
            favorited: null,
            templateTypes: null,
            objectKey: null,
            userName: null,
            droneSn: null,
            linejson: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        waylineFileApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        waylineFileDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: WaylineFileType) => {
        row = JSON.parse(JSON.stringify(row))
        waylineFileDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: WaylineFileType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            waylineFileApi().del(row.id).then(() => {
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