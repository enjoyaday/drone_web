<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-airsenseWarning-search mb15">
                        <el-input v-model="state.tableData.param.icao" placeholder="请输入ICAO 飞机地址" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.warningLevel" placeholder="请输入告警等级" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.latitude" placeholder="请输入纬度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.longitude" placeholder="请输入经度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.altitude" placeholder="请输入绝对高度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.altitudeType" placeholder="请输入绝对高度类型" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.heading" placeholder="请输入航向" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.relativeAltitude" placeholder="请输入航班相对无人机高度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.vertTrend" placeholder="请输入相对高度变化趋势" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.distance" placeholder="请输入航班与无人机的水平距离" class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:airsensewarning:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="icao" label="ICAO 飞机地址" show-overflow-tooltip></el-table-column>
                <el-table-column prop="warningLevel" label="告警等级" show-overflow-tooltip></el-table-column>
                <el-table-column prop="latitude" label="纬度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="longitude" label="经度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="altitude" label="绝对高度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="altitudeType" label="绝对高度类型" show-overflow-tooltip></el-table-column>
                <el-table-column prop="heading" label="航向" show-overflow-tooltip></el-table-column>
                <el-table-column prop="relativeAltitude" label="航班相对无人机高度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="vertTrend" label="相对高度变化趋势" show-overflow-tooltip></el-table-column>
                <el-table-column prop="distance" label="航班与无人机的水平距离" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:airsensewarning:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:airsensewarning:delete'" content="删除" placement="top">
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
        <AirsenseWarningDialog ref="airsenseWarningDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneAirsenseWarning">
    import { airsenseWarningApi } from '/@/api/drone/airsensewarning';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const AirsenseWarningDialog = defineAsyncComponent(() => import('/@/views/drone/airsensewarning/dialog.vue'));

    // 定义变量内容
    const airsenseWarningDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                icao: null,
                warningLevel: null,
                latitude: null,
                longitude: null,
                altitude: null,
                altitudeType: null,
                heading: null,
                relativeAltitude: null,
                vertTrend: null,
                distance: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            icao: null,
            warningLevel: null,
            latitude: null,
            longitude: null,
            altitude: null,
            altitudeType: null,
            heading: null,
            relativeAltitude: null,
            vertTrend: null,
            distance: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        airsenseWarningApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        airsenseWarningDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: AirsenseWarningType) => {
        row = JSON.parse(JSON.stringify(row))
        airsenseWarningDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: AirsenseWarningType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            airsenseWarningApi().del(row.id).then(() => {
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