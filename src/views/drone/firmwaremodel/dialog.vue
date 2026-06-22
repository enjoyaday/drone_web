<template>
    <div class="drone-firmwareModel-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="firmwareModelDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="firmwareId">
                            <el-input v-model="state.ruleForm.firmwareId" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="model of the device. This parameter corresponds to the device name in the device dictionary table." prop="deviceName">
                            <el-input v-model="state.ruleForm.deviceName" placeholder="请输入model of the device. This parameter corresponds to the device name in the device dictionary table." clearable></el-input>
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

<script setup lang="ts" name="droneFirmwareModelDialog">
    import constConfig from '/@/utils/constConfig';
    import { firmwareModelApi } from '/@/api/drone/firmwaremodel';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);


    // 定义变量内容
    const firmwareModelDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as FirmwareModelType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            firmwareId:{ required: true, message: "不能为空", trigger: "blur" },
            deviceName:{ required: true, message: "model of the device. This parameter corresponds to the device name in the device dictionary table.不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: FirmwareModelType) => {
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
            firmwareModelDialogFormRef.value.clearValidate();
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
        firmwareModelDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    firmwareModelApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    firmwareModelApi().update(state.ruleForm).then(()=>{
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
