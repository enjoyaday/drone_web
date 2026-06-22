<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="base-gmregion-search mb15">
                        <el-input v-model="state.tableData.param.name" placeholder="请输入名称" class="ml10 search-input" clearable></el-input>
                        <!-- <el-select v-model="state.tableData.param.level" placeholder="请选择级别" class="ml10 search-input" clearable>
                            <el-option
                                    v-for="dict in  region_level"
                                    :key="dict.value"
                                    :label="dict.label"
                                    :value="dict.value"
                            />
                        </el-select> -->
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'base:gmregion:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="name" label="名称" show-overflow-tooltip></el-table-column>
                <!-- <el-table-column prop="areaCode" label="区代码" show-overflow-tooltip></el-table-column>
                <el-table-column prop="streetCode" label="街道代码" show-overflow-tooltip></el-table-column> -->
                <el-table-column prop="committeeCode" label="居委/社区" show-overflow-tooltip></el-table-column>
                <el-table-column prop="shortName" label="简称" show-overflow-tooltip></el-table-column>
                <el-table-column prop="sort" label="排序" show-overflow-tooltip></el-table-column>
                <el-table-column prop="level" label="级别" :formatter="(row:any)=>{return proxy.selectDictLabel(region_level,row.level)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="status" label="开放状态">
                    <template #default="scope">
                        <el-switch
                            @change="updateStat(scope.row)"
                            v-model="scope.row.status"
                            active-value="1" inactive-value="0"
                            inline-prompt
                            active-text="已开放"
                            inactive-text="未开放"
                        />
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'base:gmregion:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'base:gmregion:delete'" content="删除" placement="top">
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
        <GmregionDialog ref="gmregionDialogRef" @refresh="getTableData()"
                :regionLevel-dict="region_level"
        />
    </div>
</template>

<script setup lang="ts" name="baseGmregion">
    import { gmregionApi } from '/@/api/biz/base/region';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const GmregionDialog = defineAsyncComponent(() => import('/@/views/biz/base/region/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const {  region_level } = proxy.useDict('region_level');
    const gmregionDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                name: null,
                pid: null,
                provinceCode: null,
                cityCode: null,
                areaCode: null,
                streetCode: null,
                committeeCode: null,
                shortName: null,
                cityNo: null,
                lat: null,
                lng: null,
                sort: null,
                level: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            name: null,
            pid: null,
            provinceCode: null,
            cityCode: null,
            areaCode: null,
            streetCode: null,
            committeeCode: null,
            shortName: null,
            cityNo: null,
            lat: null,
            lng: null,
            sort: null,
            level: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        gmregionApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        gmregionDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: GmregionType) => {
        row = JSON.parse(JSON.stringify(row))
        gmregionDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: GmregionType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            gmregionApi().del(row.id).then(() => {
                getTableData();
            })
        })
            .catch(() => {});
    };
    const updateStat = (row: any) => {
        row.status = row.status == 1 ? '0' : '1';
        ElMessageBox.confirm('确定修改使用状态', '提示', {
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'warning',
        }).then(() => {
            const status = row.status == 1 ? '0' : '1';
            gmregionApi().update({id:row.id,status}).then((res:any)=>{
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