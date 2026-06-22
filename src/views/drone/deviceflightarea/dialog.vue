<template>
    <div class="drone-deviceFlightArea-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="deviceFlightAreaDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="deviceSn">
                            <el-input v-model="state.ruleForm.deviceSn" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="workspaceId">
                            <el-input v-model="state.ruleForm.workspaceId" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="fileId">
                            <el-input v-model="state.ruleForm.fileId" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="syncStatus">
                            <el-input v-model="state.ruleForm.syncStatus" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="syncCode">
                            <el-input v-model="state.ruleForm.syncCode" placeholder="请输入" clearable></el-input>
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

<script setup lang="ts" name="droneDeviceFlightAreaDialog">
    import constConfig from '/@/utils/constConfig';
    import { deviceFlightAreaApi } from '/@/api/drone/deviceflightarea';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);


    // 定义变量内容
    const deviceFlightAreaDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as DeviceFlightAreaType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            deviceSn:{ required: true, message: "不能为空", trigger: "blur" },
            workspaceId:{ required: true, message: "不能为空", trigger: "blur" },
            fileId:{ required: true, message: "不能为空", trigger: "blur" },
            syncStatus:{ required: true, message: "不能为空", trigger: "blur" },
            syncCode:{ required: true, message: "不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: DeviceFlightAreaType) => {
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
            deviceFlightAreaDialogFormRef.value.clearValidate();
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
        deviceFlightAreaDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    deviceFlightAreaApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    deviceFlightAreaApi().update(state.ruleForm).then(()=>{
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
