<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="flow-gmapply-search mb15">
                        <el-input v-model="state.tableData.param.applyName" placeholder="请输入申请人姓名" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.applyIdcard" placeholder="请输入申请人身份证号码" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.burialName" placeholder="请输入入葬人姓名" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.burialIdcard" placeholder="请输入入葬人身份证号码" class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="applyName" label="申请人姓名" show-overflow-tooltip></el-table-column>
                <el-table-column prop="burialName" label="入葬人姓名" show-overflow-tooltip></el-table-column>
                <el-table-column prop="burialType" label="申葬方式" :formatter="(row:any)=>{return proxy.selectDictLabel(shenzang_type,row.burialType)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="" label="墓位" :formatter="(row:any)=>{return `B区第${row.rowNum}排${row.num}号`}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="status" label="墓位使用状态" :formatter="(row:any)=>{return proxy.selectDictLabel(muwei_status,row.status)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="regionId" label="所属辖区" :formatter="(row:any)=>{return proxy.selectDictLabel(regionDict,row.regionId)}" show-overflow-tooltip></el-table-column>
                <!-- <el-table-column prop="flowStatus" label="流程状态" :formatter="(row:any)=>{return proxy.selectDictLabel(flow_status,row.flowStatus)}" show-overflow-tooltip></el-table-column> -->
                <el-table-column prop="lotteryTime" label="摇号时间" show-overflow-tooltip></el-table-column>
                <el-table-column prop="duration" label="墓位到期时间" width="180" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="130">
                    <template #default="scope">
                            <el-button link size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)">查看</el-button>
                            <el-button v-if="scope.row.status=='1'" link size="small" text type="primary" @click="onComfirm(scope.row)">确定已用</el-button>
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
        <GmapplyDialog ref="gmapplyDialogRef"
                :nodetype-dict="node_type"
                :flowstatus-dict="flow_status"
                :user-data="state.userOptions"
                :whether-dict="whether"
                :dieReason-dict="die_reason"
                :shenzangType-dict="shenzang_type"
                :region-dict="regionDict"
        />
    </div>
</template>

<script setup lang="ts" name="flowgmapply">
    import { gmapplyApi } from '/@/api/biz/flow/gmapply';
    import constConfig from '/@/utils/constConfig';
    import { gmregionApi } from '/@/api/biz/base/region';
    import { formatDuration } from '/@/utils/angis'

    // 引入组件
    const GmapplyDialog = defineAsyncComponent(() => import('/@/views/biz/flow/complete/view.vue'));
    

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const { muwei_status,node_type,flow_status,whether,die_reason,shenzang_type } = proxy.useDict('muwei_status','node_type','flow_status','whether','die_reason','shenzang_type');
    const gmapplyDialogRef = ref();
    const regionDict = ref([]);
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                applyName: null,
                burialName: null,
                applyIdcard: null,
                burialIdcard: null,
                ...constConfig.pageModel,
            },
        },
        timer: null as any,
        userOptions: [],
        insId: '',
        flowChart: false,
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        gmapplyApi().pageAll(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
            setInterval(() => {
                state.tableData.data.map((item:any)=>{
                    if (item.seconds>0) {
                        item.seconds--;
                        item.duration = formatDuration(item.seconds);
                    }
                })
            }, 1000);
        })
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: GmapplyType) => {
        row = JSON.parse(JSON.stringify(row))
        gmapplyDialogRef.value.openDialog(row);
    };
    const onComfirm = (row: GmapplyType) => {
        ElMessageBox.confirm(`B区第${row.rowNum}排${row.num}号 墓位已使用`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            gmapplyApi().comfirmUse({id: row.id}).then(() => {
                getTableData();
            })
        })
            .catch(() => {});
    };
    // 页面加载时
    onMounted(() => {
        getTableData();
        gmregionApi().dictRegion().then(res => {
            regionDict.value = res.data;
        });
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