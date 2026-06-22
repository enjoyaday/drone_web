<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-mapGroupElement-search mb15">
                        <el-input v-model="state.tableData.param.elementId" placeholder="请输入uuid" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.elementName" placeholder="请输入The name of the element." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.display" placeholder="请输入It no longer works." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.groupId" placeholder="请输入The group_id in the map_group table." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.elementType" placeholder="请选择element type. 0" class="ml10 search-input" clearable>
                        </el-select>
                        <el-input v-model="state.tableData.param.username" placeholder="请输入The name of the creator." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.color" placeholder="请输入The color of the element. Hexadecimal." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.clampToGround" placeholder="请选择Whether it is on the ground. 1" class="ml10 search-input" clearable>
                        </el-select>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:mapgroupelement:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="elementId" label="uuid" show-overflow-tooltip></el-table-column>
                <el-table-column prop="elementName" label="The name of the element." show-overflow-tooltip></el-table-column>
                <el-table-column prop="display" label="It no longer works." show-overflow-tooltip></el-table-column>
                <el-table-column prop="groupId" label="The group_id in the map_group table." show-overflow-tooltip></el-table-column>
                <el-table-column prop="elementType" label="element type. 0" :formatter="(row:any)=>{return proxy.selectDictLabel( point; 1,row.elementType)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="username" label="The name of the creator." show-overflow-tooltip></el-table-column>
                <el-table-column prop="color" label="The color of the element. Hexadecimal." show-overflow-tooltip></el-table-column>
                <el-table-column prop="clampToGround" label="Whether it is on the ground. 1" :formatter="(row:any)=>{return proxy.selectDictLabel( true; 0,row.clampToGround)}" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:mapgroupelement:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:mapgroupelement:delete'" content="删除" placement="top">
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
        <MapGroupElementDialog ref="mapGroupElementDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneMapGroupElement">
    import { mapGroupElementApi } from '/@/api/drone/mapgroupelement';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const MapGroupElementDialog = defineAsyncComponent(() => import('/@/views/drone/mapgroupelement/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const mapGroupElementDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                elementId: null,
                elementName: null,
                display: null,
                groupId: null,
                elementType: null,
                username: null,
                color: null,
                clampToGround: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            elementId: null,
            elementName: null,
            display: null,
            groupId: null,
            elementType: null,
            username: null,
            color: null,
            clampToGround: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        mapGroupElementApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        mapGroupElementDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: MapGroupElementType) => {
        row = JSON.parse(JSON.stringify(row))
        mapGroupElementDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: MapGroupElementType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            mapGroupElementApi().del(row.id).then(() => {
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