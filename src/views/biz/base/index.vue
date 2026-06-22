<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="base-gmnumber-search mb15">
                        <el-select v-model="state.tableData.param.area" placeholder="请选择分区" class="ml10 search-input" clearable>
                            <el-option
                                    v-for="dict in mw_region"
                                    :key="dict.value"
                                    :label="dict.label"
                                    :value="dict.value"
                            />
                        </el-select>
                        <el-select v-model="state.tableData.param.rowNum" placeholder="请选择排号" class="ml10 search-input" clearable>
                            <el-option
                                    v-for="dict in mw_row_num"
                                    :key="dict.value"
                                    :label="dict.label"
                                    :value="dict.value"
                            />
                        </el-select>
                        <el-input v-model="state.tableData.param.num" placeholder="请输入编号" class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.status" placeholder="请选择状态" class="ml10 search-input" clearable>
                            <el-option
                                    v-for="dict in mw_status"
                                    :key="dict.value"
                                    :label="dict.label"
                                    :value="dict.value"
                            />
                        </el-select>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'base:gmnumber:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="area" label="分区" :formatter="(row:any)=>{return proxy.selectDictLabel(mw_region,row.area)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="rowNum" label="排号" :formatter="(row:any)=>{return proxy.selectDictLabel(mw_row_num,row.rowNum)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="num" label="编号" show-overflow-tooltip></el-table-column>
                <!-- <el-table-column prop="applyId" label="申请人编码" show-overflow-tooltip></el-table-column> -->
                <el-table-column prop="status" label="状态">
                    <template #default="scope">
                        <el-switch
                            @change="updateStatus(scope.row)"
                            v-model="scope.row.status"
                            active-value="1" inactive-value="0"
                            inline-prompt
                            active-text="已使用"
                            inactive-text="未使用"
                        />
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'base:gmnumber:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'base:gmnumber:delete'" content="删除" placement="top">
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
        <GmnumberDialog ref="gmnumberDialogRef" @refresh="getTableData()"
                :mwregion-dict="mw_region"
                :mwrownum-dict="mw_row_num"
                :mwstatus-dict="mw_status"
        />
    </div>
</template>

<script setup lang="ts" name="baseGmnumber">
    import { gmnumberApi } from '/@/api/biz/base';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const GmnumberDialog = defineAsyncComponent(() => import('/@/views/biz/base/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const { mw_region,mw_row_num,mw_status } = proxy.useDict('mw_region','mw_row_num','mw_status');
    const gmnumberDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                area: null,
                rowNum: null,
                num: null,
                applyId: null,
                status: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            area: null,
            rowNumber: null,
            num: null,
            applyId: null,
            status: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        gmnumberApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        gmnumberDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: GmnumberType) => {
        row = JSON.parse(JSON.stringify(row))
        gmnumberDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: GmnumberType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            gmnumberApi().del(row.id).then(() => {
                getTableData();
            })
        })
            .catch(() => {});
    };
    const updateStatus = (row: any) => {
        row.status = row.status == '1' ? '0' : '1';
        ElMessageBox.confirm('确定修改使用状态', '提示', {
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'warning',
        }).then(() => {
            const status = row.status == '1' ? '0' : '1';
            gmnumberApi().updateStatus({id:row.id,status}).then((res:any)=>{
                if (res.code==1) {
                    getTableData()
                }
            })

        })
        .catch(() => {
        });
    }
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