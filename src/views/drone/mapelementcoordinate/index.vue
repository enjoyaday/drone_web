<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-mapElementCoordinate-search mb15">
                        <el-input v-model="state.tableData.param.elementId" placeholder="请输入The element_id in the logs_file table." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.longitude" placeholder="请输入The longitude of this element." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.latitude" placeholder="请输入The latitude of this element." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.altitude" placeholder="请输入The altitude of this element. If the element is point, it is null." class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:mapelementcoordinate:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="elementId" label="The element_id in the logs_file table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="longitude" label="The longitude of this element." show-overflow-tooltip></el-table-column>
                <el-table-column prop="latitude" label="The latitude of this element." show-overflow-tooltip></el-table-column>
                <el-table-column prop="altitude" label="The altitude of this element. If the element is point, it is null." show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:mapelementcoordinate:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:mapelementcoordinate:delete'" content="删除" placement="top">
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
        <MapElementCoordinateDialog ref="mapElementCoordinateDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneMapElementCoordinate">
    import { mapElementCoordinateApi } from '/@/api/drone/mapelementcoordinate';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const MapElementCoordinateDialog = defineAsyncComponent(() => import('/@/views/drone/mapelementcoordinate/dialog.vue'));

    // 定义变量内容
    const mapElementCoordinateDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                elementId: null,
                longitude: null,
                latitude: null,
                altitude: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            elementId: null,
            longitude: null,
            latitude: null,
            altitude: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        mapElementCoordinateApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        mapElementCoordinateDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: MapElementCoordinateType) => {
        row = JSON.parse(JSON.stringify(row))
        mapElementCoordinateDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: MapElementCoordinateType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            mapElementCoordinateApi().del(row.id).then(() => {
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