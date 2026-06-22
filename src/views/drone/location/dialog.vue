<template>
    <div class="drone-location-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="locationDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="12" class="mb20">
                        <el-form-item label="视频流名称" prop="deviceSn">
                            <el-input v-model="state.ruleForm.deviceSn" placeholder="请输入视频流名称" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="纬度" prop="lat">
                            <el-input v-model="state.ruleForm.lat" placeholder="请输入纬度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="经度" prop="lng">
                            <el-input v-model="state.ruleForm.lng" placeholder="请输入经度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="海拔高度" prop="alt">
                            <el-input v-model="state.ruleForm.alt" placeholder="请输入海拔高度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="角度" prop="heading">
                            <el-input v-model="state.ruleForm.heading" placeholder="请输入角度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="起飞状态" prop="flystate">
                            <el-input v-model="state.ruleForm.flystate" placeholder="请输入起飞状态" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="x轴前进速度" prop="velocityx">
                            <el-input v-model="state.ruleForm.velocityx" placeholder="请输入x轴前进速度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="y轴前进速度" prop="velocityy">
                            <el-input v-model="state.ruleForm.velocityy" placeholder="请输入y轴前进速度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="z轴前进速度" prop="velocityz">
                            <el-input v-model="state.ruleForm.velocityz" placeholder="请输入z轴前进速度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="剩余电量" prop="batterpercent">
                            <el-input v-model="state.ruleForm.batterpercent" placeholder="请输入剩余电量" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="翻滚角度" prop="pitchvalue">
                            <el-input v-model="state.ruleForm.pitchvalue" placeholder="请输入翻滚角度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="偏航角度" prop="rollvalue">
                            <el-input v-model="state.ruleForm.rollvalue" placeholder="请输入偏航角度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="翻滚角度" prop="yawvalue">
                            <el-input v-model="state.ruleForm.yawvalue" placeholder="请输入翻滚角度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="" prop="times">
                            <el-input v-model="state.ruleForm.times" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="创建时间" prop="createDate">
                            <el-input v-model="state.ruleForm.createDate" placeholder="请输入创建时间" clearable></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <template #footer>
				<span class="dialog-footer">
					<el-button @click="onCancel" size="default">取 消</el-button>
					<el-button type="primary" @click="onSubmit" size="default">{{ state.dialog.submitTxt }}</el-button>
				</span>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts" name="droneLocationDialog">
    import constConfig from '/@/utils/constConfig';
    import { locationApi } from '/@/api/drone/location';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);


    // 定义变量内容
    const locationDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as LocationType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            deviceSn:{ required: true, message: "视频流名称不能为空", trigger: "blur" },
            lat:{ required: true, message: "纬度不能为空", trigger: "blur" },
            lng:{ required: true, message: "经度不能为空", trigger: "blur" },
            alt:{ required: true, message: "海拔高度不能为空", trigger: "blur" },
            heading:{ required: true, message: "角度不能为空", trigger: "blur" },
            flystate:{ required: true, message: "起飞状态不能为空", trigger: "blur" },
            velocityx:{ required: true, message: "x轴前进速度不能为空", trigger: "blur" },
            velocityy:{ required: true, message: "y轴前进速度不能为空", trigger: "blur" },
            velocityz:{ required: true, message: "z轴前进速度不能为空", trigger: "blur" },
            batterpercent:{ required: true, message: "剩余电量不能为空", trigger: "blur" },
            pitchvalue:{ required: true, message: "翻滚角度不能为空", trigger: "blur" },
            rollvalue:{ required: true, message: "偏航角度不能为空", trigger: "blur" },
            yawvalue:{ required: true, message: "翻滚角度不能为空", trigger: "blur" },
            times:{ required: true, message: "不能为空", trigger: "blur" },
            createDate:{ required: true, message: "创建时间不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: LocationType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增无人机位置信息';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改无人机位置信息';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            locationDialogFormRef.value.clearValidate();
        });
    };
    // 关闭弹窗
    const closeDialog = () => {
        state.dialog.isShowDialog = false;
    };
    // 取消
    const onCancel = () => {
        closeDialog();
    };
    // 提交
    const onSubmit = () => {
        locationDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    locationApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    locationApi().update(state.ruleForm).then(()=>{
                        closeDialog();
                        emit('refresh');
                    })
                }
            }
        })
    };

    // 暴露变量
    defineExpose({
        openDialog,
    });
</script>
