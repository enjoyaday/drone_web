<template>
    <div class="table-body-container layout-padding">
        <el-card shadow="hover" class="layout-padding-auto">
            <div class="drone-location-search mb15">
                        <el-input v-model="state.tableData.param.deviceSn" placeholder="请输入视频流名称" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.lat" placeholder="请输入纬度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.lng" placeholder="请输入经度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.alt" placeholder="请输入海拔高度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.heading" placeholder="请输入角度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.flystate" placeholder="请输入起飞状态" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.velocityx" placeholder="请输入x轴前进速度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.velocityy" placeholder="请输入y轴前进速度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.velocityz" placeholder="请输入z轴前进速度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.batterpercent" placeholder="请输入剩余电量" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.pitchvalue" placeholder="请输入翻滚角度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.rollvalue" placeholder="请输入偏航角度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.yawvalue" placeholder="请输入翻滚角度" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.times" placeholder="请输入" class="ml10 search-input" clearable></el-input>
                        <el-input v-model="state.tableData.param.createDate" placeholder="请输入创建时间" class="ml10 search-input" clearable></el-input>
                <el-button icon="Search" size="default" @click="getTableData" type="primary" class="ml10">
                    查询
                </el-button>
                    <el-button icon="DocumentAdd" v-auth="'drone:location:add'" size="default" type="success" class="ml10" @click="onOpenAdd(state.add)">
                        新增
                    </el-button>
            </div>
            <el-table :data="state.tableData.data" v-loading="state.tableData.loading" style="width: 100%">
                <el-table-column prop="deviceSn" label="视频流名称" show-overflow-tooltip></el-table-column>
                <el-table-column prop="lat" label="纬度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="lng" label="经度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="alt" label="海拔高度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="heading" label="角度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="flystate" label="起飞状态" show-overflow-tooltip></el-table-column>
                <el-table-column prop="velocityx" label="x轴前进速度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="velocityy" label="y轴前进速度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="velocityz" label="z轴前进速度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="batterpercent" label="剩余电量" show-overflow-tooltip></el-table-column>
                <el-table-column prop="pitchvalue" label="翻滚角度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="rollvalue" label="偏航角度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="yawvalue" label="翻滚角度" show-overflow-tooltip></el-table-column>
                <el-table-column prop="times" label="" show-overflow-tooltip></el-table-column>
                <el-table-column prop="createDate" label="创建时间" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="100">
                    <template #default="scope">
                        <el-tooltip v-auth="'drone:location:update'" content="修改" placement="top">
                            <el-button link icon="Edit" size="small" text type="primary" @click="onOpenEdit(state.edit, scope.row)"></el-button>
                        </el-tooltip>
                        <el-tooltip v-auth="'drone:location:delete'" content="删除" placement="top">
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
        <LocationDialog ref="locationDialogRef" @refresh="getTableData()"
        />
    </div>
</template>

<script setup lang="ts" name="droneLocation">
    import { locationApi } from '/@/api/drone/location';
    import constConfig from '/@/utils/constConfig';

    // 引入组件
    const LocationDialog = defineAsyncComponent(() => import('/@/views/drone/location/dialog.vue'));

    // 定义变量内容
    const locationDialogRef = ref();
    const state = reactive({
        tableData: {
            data: [],
            total: 0,
            loading: false,
            param: {
                deviceSn: null,
                lat: null,
                lng: null,
                alt: null,
                heading: null,
                flystate: null,
                velocityx: null,
                velocityy: null,
                velocityz: null,
                batterpercent: null,
                pitchvalue: null,
                rollvalue: null,
                yawvalue: null,
                times: null,
                createDate: null,
                ...constConfig.pageModel,
            },
        },
        formData: {
            deviceSn: null,
            lat: null,
            lng: null,
            alt: null,
            heading: null,
            flystate: null,
            velocityx: null,
            velocityy: null,
            velocityz: null,
            batterpercent: null,
            pitchvalue: null,
            rollvalue: null,
            yawvalue: null,
            times: null,
            createDate: null,
        },
        ...constConfig.dialogType
    });

    // 初始化表格数据
    const getTableData = () => {
        state.tableData.loading = true;
        locationApi().page(state.tableData.param).then(res=>{
            state.tableData.data = res.data.records??[];
            state.tableData.total = res.data.total;
            state.tableData.loading = false;
        })
    };
    // 打开新增字典弹窗
    const onOpenAdd = (type: string) => {
        let row = JSON.parse(JSON.stringify(state.formData));
        locationDialogRef.value.openDialog(type, row);
    };
    // 打开修改字典弹窗
    const onOpenEdit = (type: string, row: LocationType) => {
        row = JSON.parse(JSON.stringify(row))
        locationDialogRef.value.openDialog(type, row);
    };
    // 删除字典
    const onRowDel = (row: LocationType) => {
        ElMessageBox.confirm(`${constConfig.delString.tip1 + row.label + constConfig.delString.tip2}`, '提示', {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }).then(() => {
            locationApi().del(row.id).then(() => {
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