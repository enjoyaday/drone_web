<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-waylineJob-search mb15">
                        <el-input v-model="state.tableData.param.jobId" placeholder="请输入uuid" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.name" placeholder="请输入The name of the job." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.fileId" placeholder="请输入The wayline file used for this job." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.dockSn" placeholder="请输入Which dock executes the job." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.workspaceId" placeholder="请输入Which workspace the current job belongs to." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.taskType" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.waylineType" placeholder="请输入The template type of the wayline." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.executeTime" placeholder="请输入actual begin time" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.completedTime" placeholder="请输入actual end time" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.username" placeholder="请输入The name of the creator." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.beginTime" placeholder="请输入planned begin time" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.endTime" placeholder="请输入planned end time" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.errorCode" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.status" placeholder="请选择1" class="ml10 search-input" clearable>
                        </el-select>
                        <el-select v-model="state.tableData.param.rthAltitude" placeholder="请选择return to home altitude. min" class="ml10 search-input" clearable>
                        </el-select>
                        <el-select v-model="state.tableData.param.outOfControl" placeholder="请选择out of control action. 0" class="ml10 search-input" clearable>
                        </el-select>
                        <el-input v-model="state.tableData.param.mediaCount" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.parentId" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:waylinejob:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="jobId" label="uuid" show-overflow-tooltip></el-table-column>
                <el-table-column prop="name" label="The name of the job." show-overflow-tooltip></el-table-column>
                <el-table-column prop="fileId" label="The wayline file used for this job." show-overflow-tooltip></el-table-column>
                <el-table-column prop="dockSn" label="Which dock executes the job." show-overflow-tooltip></el-table-column>
                <el-table-column prop="workspaceId" label="Which workspace the current job belongs to." show-overflow-tooltip></el-table-column>
                <el-table-column prop="taskType" label="" show-overflow-tooltip></el-table-column>
                <el-table-column prop="waylineType" label="The template type of the wayline." show-overflow-tooltip></el-table-column>
                <el-table-column prop="executeTime" label="actual begin time" show-overflow-tooltip></el-table-column>
                <el-table-column prop="completedTime" label="actual end time" show-overflow-tooltip></el-table-column>
                <el-table-column prop="username" label="The name of the creator." show-overflow-tooltip></el-table-column>
                <el-table-column prop="beginTime" label="planned begin time" show-overflow-tooltip></el-table-column>
                <el-table-column prop="endTime" label="planned end time" show-overflow-tooltip></el-table-column>
                <el-table-column prop="errorCode" label="" show-overflow-tooltip></el-table-column>
                <el-table-column prop="status" label="1" :formatter="(row:any)=>{return proxy.selectDictLabel( pending; 2,row.status)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="rthAltitude" label="return to home altitude. min" :formatter="(row:any)=>{return proxy.selectDictLabel( 20m; max,row.rthAltitude)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="outOfControl" label="out of control action. 0" :formatter="(row:any)=>{return proxy.selectDictLabel( go home; 1,row.outOfControl)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="mediaCount" label="" show-overflow-tooltip></el-table-column>
                <el-table-column prop="parentId" label="" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:waylinejob:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:waylinejob:delete'" content="删除" placement="top">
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
        <WaylineJobDialog ref="waylineJobDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneWaylineJob">
    import { waylineJobApi } from '/@/api/drone/waylinejob';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const WaylineJobDialog = defineAsyncComponent(() => import('/@/views/drone/waylinejob/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const waylineJobDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                jobId: null,
                name: null,
                fileId: null,
                dockSn: null,
                workspaceId: null,
                taskType: null,
                waylineType: null,
                executeTime: null,
                completedTime: null,
                username: null,
                beginTime: null,
                endTime: null,
                errorCode: null,
                status: null,
                rthAltitude: null,
                outOfControl: null,
                mediaCount: null,
                parentId: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            jobId: null,
            name: null,
            fileId: null,
            dockSn: null,
            workspaceId: null,
            taskType: null,
            waylineType: null,
            executeTime: null,
            completedTime: null,
            username: null,
            beginTime: null,
            endTime: null,
            errorCode: null,
            status: null,
            rthAltitude: null,
            outOfControl: null,
            mediaCount: null,
            parentId: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        waylineJobApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        waylineJobDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: WaylineJobType) => {
        row = JSON.parse(JSON.stringify(row))
        waylineJobDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: WaylineJobType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            waylineJobApi().del(row.id).then(() => {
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