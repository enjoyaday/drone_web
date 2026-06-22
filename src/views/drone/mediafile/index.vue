<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-mediaFile-search mb15">
                        <el-input v-model="state.tableData.param.fileId" placeholder="请输入uuid" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.fileName" placeholder="请输入The original name of the file." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.filePath" placeholder="请输入The path of the file." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.workspaceId" placeholder="请输入The workspace to which the file belongs." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.fingerprint" placeholder="请输入The fingerprint of the file. This property exists only for media files uploaded by Pilot." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.tinnyFingerprint" placeholder="请输入The tiny fingerprint of the file. This property exists only for media files uploaded by Pilot." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.objectKey" placeholder="请输入The key of the file in the bucket." class="ml10 search-input" clearable></el-input>
                        <el-select v-model="state.tableData.param.subFileType" placeholder="请选择This property exists only for image files uploaded by Pilot. 0" class="ml10 search-input" clearable>
                        </el-select>
                        <el-input v-model="state.tableData.param.isOriginal" placeholder="请输入Whether is the original image." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.drone" placeholder="请输入The sn of the drone which create the file." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.payload" placeholder="请输入The name of the drone payload which create the file." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.jobId" placeholder="请输入The job_id in the wayline_job table. Whether the file belongs to the dock task." class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:mediafile:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="fileId" label="uuid" show-overflow-tooltip></el-table-column>
                <el-table-column prop="fileName" label="The original name of the file." show-overflow-tooltip></el-table-column>
                <el-table-column prop="filePath" label="The path of the file." show-overflow-tooltip></el-table-column>
                <el-table-column prop="workspaceId" label="The workspace to which the file belongs." show-overflow-tooltip></el-table-column>
                <el-table-column prop="fingerprint" label="The fingerprint of the file. This property exists only for media files uploaded by Pilot." show-overflow-tooltip></el-table-column>
                <el-table-column prop="tinnyFingerprint" label="The tiny fingerprint of the file. This property exists only for media files uploaded by Pilot." show-overflow-tooltip></el-table-column>
                <el-table-column prop="objectKey" label="The key of the file in the bucket." show-overflow-tooltip></el-table-column>
                <el-table-column prop="subFileType" label="This property exists only for image files uploaded by Pilot. 0" :formatter="(row:any)=>{return proxy.selectDictLabel( normal picture; 1,row.subFileType)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="isOriginal" label="Whether is the original image." show-overflow-tooltip></el-table-column>
                <el-table-column prop="drone" label="The sn of the drone which create the file." show-overflow-tooltip></el-table-column>
                <el-table-column prop="payload" label="The name of the drone payload which create the file." show-overflow-tooltip></el-table-column>
                <el-table-column prop="jobId" label="The job_id in the wayline_job table. Whether the file belongs to the dock task." show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:mediafile:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:mediafile:delete'" content="删除" placement="top">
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
        <MediaFileDialog ref="mediaFileDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneMediaFile">
    import { mediaFileApi } from '/@/api/drone/mediafile';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const MediaFileDialog = defineAsyncComponent(() => import('/@/views/drone/mediafile/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const mediaFileDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                fileId: null,
                fileName: null,
                filePath: null,
                workspaceId: null,
                fingerprint: null,
                tinnyFingerprint: null,
                objectKey: null,
                subFileType: null,
                isOriginal: null,
                drone: null,
                payload: null,
                jobId: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            fileId: null,
            fileName: null,
            filePath: null,
            workspaceId: null,
            fingerprint: null,
            tinnyFingerprint: null,
            objectKey: null,
            subFileType: null,
            isOriginal: null,
            drone: null,
            payload: null,
            jobId: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        mediaFileApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        mediaFileDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: MediaFileType) => {
        row = JSON.parse(JSON.stringify(row))
        mediaFileDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: MediaFileType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            mediaFileApi().del(row.id).then(() => {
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