<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-flightAreaProperty-search mb15">
                        <el-input v-model="state.tableData.param.elementId" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.type" placeholder="请输入dfence/nfz" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.enable" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.subType" placeholder="请选择options" class="ml10 search-input" clearable>
                            <el-option
                                    v-for="dict in  Circle "
                                    :key="dict.value"
                                    :label="dict.label"
                                    :value="dict.value"
                            />
                        </el-select>
                        <el-select v-model="state.tableData.param.radius" placeholder="请选择unit" class="ml10 search-input" clearable>
                            <el-option
                                    v-for="dict in  cm"
                                    :key="dict.value"
                                    :label="dict.label"
                                    :value="dict.value"
                            />
                        </el-select>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:flightareaproperty:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="elementId" label="" show-overflow-tooltip></el-table-column>
                <el-table-column prop="type" label="dfence/nfz" show-overflow-tooltip></el-table-column>
                <el-table-column prop="enable" label="" show-overflow-tooltip></el-table-column>
                <el-table-column prop="subType" label="options" :formatter="(row:any)=>{return proxy.selectDictLabel( Circle ,row.subType)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="radius" label="unit" :formatter="(row:any)=>{return proxy.selectDictLabel( cm,row.radius)}" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:flightareaproperty:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:flightareaproperty:delete'" content="删除" placement="top">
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
        <FlightAreaPropertyDialog ref="flightAreaPropertyDialogRef" @refresh="getTableData()"
                : Circle -dict=" Circle "
                : cm-dict=" cm"
        />
    </div>
</template>

<script setup lang="ts" name="droneFlightAreaProperty">
    import { flightAreaPropertyApi } from '/@/api/drone/flightareaproperty';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const FlightAreaPropertyDialog = defineAsyncComponent(() => import('/@/views/drone/flightareaproperty/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const {  Circle , cm } = proxy.useDict(' Circle ',' cm');
    const flightAreaPropertyDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                elementId: null,
                type: null,
                enable: null,
                subType: null,
                radius: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            elementId: null,
            type: null,
            enable: null,
            subType: null,
            radius: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        flightAreaPropertyApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        flightAreaPropertyDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: FlightAreaPropertyType) => {
        row = JSON.parse(JSON.stringify(row))
        flightAreaPropertyDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: FlightAreaPropertyType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            flightAreaPropertyApi().del(row.id).then(() => {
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