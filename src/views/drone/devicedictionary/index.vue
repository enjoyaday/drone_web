<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-deviceDictionary-search mb15">
                        <el-select v-model="state.tableData.param.domain" placeholder="请选择This parameter corresponds to the domain in the Product Type section of the document. 0" class="ml10 search-input" clearable>
                        </el-select>
                        <el-input v-model="state.tableData.param.deviceType" placeholder="请输入This parameter corresponds to the type in the Product Type section of the document." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.subType" placeholder="请输入This parameter corresponds to the sub_type in the Product Type section of the document." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.deviceName" placeholder="请输入This parameter corresponds to the name in the Product Type section of the document." class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.deviceDesc" placeholder="请输入remark" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.parentId" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:devicedictionary:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="domain" label="This parameter corresponds to the domain in the Product Type section of the document. 0" :formatter="(row:any)=>{return proxy.selectDictLabel( drone; 1,row.domain)}" show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceType" label="This parameter corresponds to the type in the Product Type section of the document." show-overflow-tooltip></el-table-column>
                <el-table-column prop="subType" label="This parameter corresponds to the sub_type in the Product Type section of the document." show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceName" label="This parameter corresponds to the name in the Product Type section of the document." show-overflow-tooltip></el-table-column>
                <el-table-column prop="deviceDesc" label="remark" show-overflow-tooltip></el-table-column>
                <el-table-column prop="parentId" label="" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:devicedictionary:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:devicedictionary:delete'" content="删除" placement="top">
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
        <DeviceDictionaryDialog ref="deviceDictionaryDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneDeviceDictionary">
    import { deviceDictionaryApi } from '/@/api/drone/devicedictionary';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const DeviceDictionaryDialog = defineAsyncComponent(() => import('/@/views/drone/devicedictionary/dialog.vue'));

    // 定义变量内容
    const { proxy } = <any>getCurrentInstance();
    const deviceDictionaryDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                domain: null,
                deviceType: null,
                subType: null,
                deviceName: null,
                deviceDesc: null,
                parentId: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            domain: null,
            deviceType: null,
            subType: null,
            deviceName: null,
            deviceDesc: null,
            parentId: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        deviceDictionaryApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        deviceDictionaryDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: DeviceDictionaryType) => {
        row = JSON.parse(JSON.stringify(row))
        deviceDictionaryDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: DeviceDictionaryType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            deviceDictionaryApi().del(row.id).then(() => {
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