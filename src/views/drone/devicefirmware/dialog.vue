<template>
    <div class="drone-deviceFirmware-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="deviceFirmwareDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="12" class="mb20">
                        <el-form-item label="uuid" prop="firmwareId">
                            <el-input v-model="state.ruleForm.firmwareId" placeholder="请输入uuid" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The file name of the firmware package, including the file suffix" prop="fileName">
                            <el-input v-model="state.ruleForm.fileName" placeholder="请输入The file name of the firmware package, including the file suffix" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="It needs to be formatted according to the official firmware version. 00.00.0000" prop="firmwareVersion">
                            <el-input v-model="state.ruleForm.firmwareVersion" placeholder="请输入It needs to be formatted according to the official firmware version. 00.00.0000" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The object key of the firmware package in the bucket." prop="objectKey">
                            <el-input v-model="state.ruleForm.objectKey" placeholder="请输入The object key of the firmware package in the bucket." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The size of the firmware package." prop="fileSize">
                            <el-input v-model="state.ruleForm.fileSize" placeholder="请输入The size of the firmware package." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The md5 of the firmware package." prop="fileMd5">
                            <el-input v-model="state.ruleForm.fileMd5" placeholder="请输入The md5 of the firmware package." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="" prop="workspaceId">
                            <el-input v-model="state.ruleForm.workspaceId" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The release note of the firmware package." prop="releaseNote">
                            <el-input v-model="state.ruleForm.releaseNote" placeholder="请输入The release note of the firmware package." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The release date of the firmware package." prop="releaseDate">
                            <el-input v-model="state.ruleForm.releaseDate" placeholder="请输入The release date of the firmware package." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The name of the creator." prop="userName">
                            <el-input v-model="state.ruleForm.userName" placeholder="请输入The name of the creator." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="Availability of the firmware package. 1" prop="status">
                            <el-select v-model="state.ruleForm.status" placeholder="请选择Availability of the firmware package. 1" clearable>
                            </el-select>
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

<script setup lang="ts" name="droneDeviceFirmwareDialog">
    import constConfig from '/@/utils/constConfig';
    import { deviceFirmwareApi } from '/@/api/drone/devicefirmware';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const deviceFirmwareDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as DeviceFirmwareType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            firmwareId:{ required: true, message: "uuid不能为空", trigger: "blur" },
            fileName:{ required: true, message: "The file name of the firmware package, including the file suffix不能为空", trigger: "blur" },
            firmwareVersion:{ required: true, message: "It needs to be formatted according to the official firmware version. 00.00.0000不能为空", trigger: "blur" },
            objectKey:{ required: true, message: "The object key of the firmware package in the bucket.不能为空", trigger: "blur" },
            fileSize:{ required: true, message: "The size of the firmware package.不能为空", trigger: "blur" },
            fileMd5:{ required: true, message: "The md5 of the firmware package.不能为空", trigger: "blur" },
            workspaceId:{ required: true, message: "不能为空", trigger: "blur" },
            releaseNote:{ required: true, message: "The release note of the firmware package.不能为空", trigger: "blur" },
            releaseDate:{ required: true, message: "The release date of the firmware package.不能为空", trigger: "blur" },
            userName:{ required: true, message: "The name of the creator.不能为空", trigger: "blur" },
            status:{ required: true, message: "Availability of the firmware package. 1不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: DeviceFirmwareType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增Firmware file information';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改Firmware file information';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            deviceFirmwareDialogFormRef.value.clearValidate();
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
        deviceFirmwareDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    deviceFirmwareApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    deviceFirmwareApi().update(state.ruleForm).then(()=>{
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
