<template>
    <div class="drone-device-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="deviceDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="12" class="mb20">
                        <el-form-item label="dock, drone, remote control" prop="deviceSn">
                            <el-input v-model="state.ruleForm.deviceSn" placeholder="请输入dock, drone, remote control" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="model of the device. This parameter corresponds to the device name in the device dictionary table." prop="deviceName">
                            <el-input v-model="state.ruleForm.deviceName" placeholder="请输入model of the device. This parameter corresponds to the device name in the device dictionary table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The account used when the device was bound." prop="userId">
                            <el-input v-model="state.ruleForm.userId" placeholder="请输入The account used when the device was bound." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="custom name of the device" prop="nickname">
                            <el-input v-model="state.ruleForm.nickname" placeholder="请输入custom name of the device" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The workspace to which the current device belongs." prop="workspaceId">
                            <el-input v-model="state.ruleForm.workspaceId" placeholder="请输入The workspace to which the current device belongs." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="This parameter corresponds to the device type in the device dictionary table." prop="deviceType">
                            <el-input v-model="state.ruleForm.deviceType" placeholder="请输入This parameter corresponds to the device type in the device dictionary table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="This parameter corresponds to the sub type in the device dictionary table." prop="subType">
                            <el-input v-model="state.ruleForm.subType" placeholder="请输入This parameter corresponds to the sub type in the device dictionary table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="This parameter corresponds to the domain in the device dictionary table." prop="domain">
                            <el-input v-model="state.ruleForm.domain" placeholder="请输入This parameter corresponds to the domain in the device dictionary table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="firmware version of the device" prop="firmwareVersion">
                            <el-input v-model="state.ruleForm.firmwareVersion" placeholder="请输入firmware version of the device" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="1" prop="compatibleStatus">
                            <el-select v-model="state.ruleForm.compatibleStatus" placeholder="请选择1" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="version of the protocol. This field is currently not useful." prop="version">
                            <el-input v-model="state.ruleForm.version" placeholder="请输入version of the protocol. This field is currently not useful." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="Control of the drone, A control or B control." prop="deviceIndex">
                            <el-input v-model="state.ruleForm.deviceIndex" placeholder="请输入Control of the drone, A control or B control." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The device controlled by the gateway." prop="childSn">
                            <el-input v-model="state.ruleForm.childSn" placeholder="请输入The device controlled by the gateway." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The time when the device is bound to the workspace." prop="boundTime">
                            <el-input v-model="state.ruleForm.boundTime" placeholder="请输入The time when the device is bound to the workspace." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The status when the device is bound to the workspace. 1" prop="boundStatus">
                            <el-select v-model="state.ruleForm.boundStatus" placeholder="请选择The status when the device is bound to the workspace. 1" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The time of the last device login." prop="loginTime">
                            <el-input v-model="state.ruleForm.loginTime" placeholder="请输入The time of the last device login." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="" prop="deviceDesc">
                            <el-input v-model="state.ruleForm.deviceDesc" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The icon displayed on the remote control." prop="urlNormal">
                            <el-input v-model="state.ruleForm.urlNormal" placeholder="请输入The icon displayed on the remote control." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The icon displayed on the remote control when it is selected." prop="urlSelect">
                            <el-input v-model="state.ruleForm.urlSelect" placeholder="请输入The icon displayed on the remote control when it is selected." clearable></el-input>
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

<script setup lang="ts" name="droneDeviceDialog">
    import constConfig from '/@/utils/constConfig';
    import { deviceApi } from '/@/api/drone/device';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const deviceDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as DeviceType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            deviceSn:{ required: true, message: "dock, drone, remote control不能为空", trigger: "blur" },
            deviceName:{ required: true, message: "model of the device. This parameter corresponds to the device name in the device dictionary table.不能为空", trigger: "blur" },
            userId:{ required: true, message: "The account used when the device was bound.不能为空", trigger: "blur" },
            nickname:{ required: true, message: "custom name of the device不能为空", trigger: "blur" },
            workspaceId:{ required: true, message: "The workspace to which the current device belongs.不能为空", trigger: "blur" },
            deviceType:{ required: true, message: "This parameter corresponds to the device type in the device dictionary table.不能为空", trigger: "blur" },
            subType:{ required: true, message: "This parameter corresponds to the sub type in the device dictionary table.不能为空", trigger: "blur" },
            domain:{ required: true, message: "This parameter corresponds to the domain in the device dictionary table.不能为空", trigger: "blur" },
            firmwareVersion:{ required: true, message: "firmware version of the device不能为空", trigger: "blur" },
            compatibleStatus:{ required: true, message: "1不能为空", trigger: "blur" },
            version:{ required: true, message: "version of the protocol. This field is currently not useful.不能为空", trigger: "blur" },
            deviceIndex:{ required: true, message: "Control of the drone, A control or B control.不能为空", trigger: "blur" },
            childSn:{ required: true, message: "The device controlled by the gateway.不能为空", trigger: "blur" },
            boundTime:{ required: true, message: "The time when the device is bound to the workspace.不能为空", trigger: "blur" },
            boundStatus:{ required: true, message: "The status when the device is bound to the workspace. 1不能为空", trigger: "blur" },
            loginTime:{ required: true, message: "The time of the last device login.不能为空", trigger: "blur" },
            deviceDesc:{ required: true, message: "不能为空", trigger: "blur" },
            urlNormal:{ required: true, message: "The icon displayed on the remote control.不能为空", trigger: "blur" },
            urlSelect:{ required: true, message: "The icon displayed on the remote control when it is selected.不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: DeviceType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增Device information';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改Device information';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            deviceDialogFormRef.value.clearValidate();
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
        deviceDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    deviceApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    deviceApi().update(state.ruleForm).then(()=>{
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
