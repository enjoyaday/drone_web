<template>
    <div class="drone-airsenseWarning-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="airsenseWarningDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="ICAO 飞机地址" prop="icao">
                            <el-input v-model="state.ruleForm.icao" placeholder="请输入ICAO 飞机地址" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="告警等级" prop="warningLevel">
                            <el-input v-model="state.ruleForm.warningLevel" placeholder="请输入告警等级" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="纬度" prop="latitude">
                            <el-input v-model="state.ruleForm.latitude" placeholder="请输入纬度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="经度" prop="longitude">
                            <el-input v-model="state.ruleForm.longitude" placeholder="请输入经度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="绝对高度" prop="altitude">
                            <el-input v-model="state.ruleForm.altitude" placeholder="请输入绝对高度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="绝对高度类型" prop="altitudeType">
                            <el-input v-model="state.ruleForm.altitudeType" placeholder="请输入绝对高度类型" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="航向" prop="heading">
                            <el-input v-model="state.ruleForm.heading" placeholder="请输入航向" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="航班相对无人机高度" prop="relativeAltitude">
                            <el-input v-model="state.ruleForm.relativeAltitude" placeholder="请输入航班相对无人机高度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="相对高度变化趋势" prop="vertTrend">
                            <el-input v-model="state.ruleForm.vertTrend" placeholder="请输入相对高度变化趋势" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="航班与无人机的水平距离" prop="distance">
                            <el-input v-model="state.ruleForm.distance" placeholder="请输入航班与无人机的水平距离" clearable></el-input>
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

<script setup lang="ts" name="droneAirsenseWarningDialog">
    import constConfig from '/@/utils/constConfig';
    import { airsenseWarningApi } from '/@/api/drone/airsensewarning';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);


    // 定义变量内容
    const airsenseWarningDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as AirsenseWarningType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            icao:{ required: true, message: "ICAO 飞机地址不能为空", trigger: "blur" },
            warningLevel:{ required: true, message: "告警等级不能为空", trigger: "blur" },
            latitude:{ required: true, message: "纬度不能为空", trigger: "blur" },
            longitude:{ required: true, message: "经度不能为空", trigger: "blur" },
            altitude:{ required: true, message: "绝对高度不能为空", trigger: "blur" },
            altitudeType:{ required: true, message: "绝对高度类型不能为空", trigger: "blur" },
            heading:{ required: true, message: "航向不能为空", trigger: "blur" },
            relativeAltitude:{ required: true, message: "航班相对无人机高度不能为空", trigger: "blur" },
            vertTrend:{ required: true, message: "相对高度变化趋势不能为空", trigger: "blur" },
            distance:{ required: true, message: "航班与无人机的水平距离不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: AirsenseWarningType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            airsenseWarningDialogFormRef.value.clearValidate();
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
        airsenseWarningDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    airsenseWarningApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    airsenseWarningApi().update(state.ruleForm).then(()=>{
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
