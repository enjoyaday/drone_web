<template>
    <div class="drone-devicePayload-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="devicePayloadDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The sn of the device payload." prop="payloadSn">
                            <el-input v-model="state.ruleForm.payloadSn" placeholder="请输入The sn of the device payload." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="model of the payload. This parameter corresponds to the device name in the device dictionary table." prop="payloadName">
                            <el-input v-model="state.ruleForm.payloadName" placeholder="请输入model of the payload. This parameter corresponds to the device name in the device dictionary table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="This parameter corresponds to the device type in the device dictionary table." prop="payloadType">
                            <el-input v-model="state.ruleForm.payloadType" placeholder="请输入This parameter corresponds to the device type in the device dictionary table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="This parameter corresponds to the sub type in the device dictionary table." prop="subType">
                            <el-input v-model="state.ruleForm.subType" placeholder="请输入This parameter corresponds to the sub type in the device dictionary table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="firmware version of the device payload" prop="firmwareVersion">
                            <el-input v-model="state.ruleForm.firmwareVersion" placeholder="请输入firmware version of the device payload" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The location of the payload on the device." prop="payloadIndex">
                            <el-input v-model="state.ruleForm.payloadIndex" placeholder="请输入The location of the payload on the device." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="Which device the current payload belongs to." prop="deviceSn">
                            <el-input v-model="state.ruleForm.deviceSn" placeholder="请输入Which device the current payload belongs to." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="payloadDesc">
                            <el-input v-model="state.ruleForm.payloadDesc" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="controlSource">
                            <el-input v-model="state.ruleForm.controlSource" placeholder="请输入" clearable></el-input>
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

<script setup lang="ts" name="droneDevicePayloadDialog">
    import constConfig from '/@/utils/constConfig';
    import { devicePayloadApi } from '/@/api/drone/devicepayload';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);


    // 定义变量内容
    const devicePayloadDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as DevicePayloadType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            payloadSn:{ required: true, message: "The sn of the device payload.不能为空", trigger: "blur" },
            payloadName:{ required: true, message: "model of the payload. This parameter corresponds to the device name in the device dictionary table.不能为空", trigger: "blur" },
            payloadType:{ required: true, message: "This parameter corresponds to the device type in the device dictionary table.不能为空", trigger: "blur" },
            subType:{ required: true, message: "This parameter corresponds to the sub type in the device dictionary table.不能为空", trigger: "blur" },
            firmwareVersion:{ required: true, message: "firmware version of the device payload不能为空", trigger: "blur" },
            payloadIndex:{ required: true, message: "The location of the payload on the device.不能为空", trigger: "blur" },
            deviceSn:{ required: true, message: "Which device the current payload belongs to.不能为空", trigger: "blur" },
            payloadDesc:{ required: true, message: "不能为空", trigger: "blur" },
            controlSource:{ required: true, message: "不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: DevicePayloadType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增The payload information of the device.';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改The payload information of the device.';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            devicePayloadDialogFormRef.value.clearValidate();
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
        devicePayloadDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    devicePayloadApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    devicePayloadApi().update(state.ruleForm).then(()=>{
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
