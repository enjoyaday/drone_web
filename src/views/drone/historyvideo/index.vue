<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-historyVideo-search mb15">
                        <el-input v-model="state.tableData.param.dronesn" placeholder="请输入无人机编码" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.videoDate" placeholder="请输入视频日期" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.videoPath" placeholder="请输入视频文件路径" class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:historyvideo:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="dronesn" label="无人机编码" show-overflow-tooltip></el-table-column>
                <el-table-column prop="videoDate" label="视频日期" show-overflow-tooltip></el-table-column>
                <el-table-column prop="videoPath" label="视频文件路径" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:historyvideo:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:historyvideo:delete'" content="删除" placement="top">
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
        <HistoryVideoDialog ref="historyVideoDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneHistoryVideo">
    import { historyVideoApi } from '/@/api/drone/historyvideo';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const HistoryVideoDialog = defineAsyncComponent(() => import('/@/views/drone/historyvideo/dialog.vue'));

    // 定义变量内容
    const historyVideoDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                dronesn: null,
                videoDate: null,
                videoPath: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            dronesn: null,
            videoDate: null,
            videoPath: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        historyVideoApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        historyVideoDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: HistoryVideoType) => {
        row = JSON.parse(JSON.stringify(row))
        historyVideoDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: HistoryVideoType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            historyVideoApi().del(row.id).then(() => {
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