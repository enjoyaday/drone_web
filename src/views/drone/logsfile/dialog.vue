<template>
    <div class="drone-logsFile-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="logsFileDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="uuid" prop="fileId">
                            <el-input v-model="state.ruleForm.fileId" placeholder="请输入uuid" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The name of the file in the bucket." prop="name">
                            <el-input v-model="state.ruleForm.name" placeholder="请输入The name of the file in the bucket." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="file size" prop="size">
                            <el-input v-model="state.ruleForm.size" placeholder="请输入file size" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The logs_id in the manage_device_logs table." prop="logsId">
                            <el-input v-model="state.ruleForm.logsId" placeholder="请输入The logs_id in the manage_device_logs table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The sn of the device." prop="deviceSn">
                            <el-input v-model="state.ruleForm.deviceSn" placeholder="请输入The sn of the device." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="file fingerprint" prop="fingerprint">
                            <el-input v-model="state.ruleForm.fingerprint" placeholder="请输入file fingerprint" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The key of the file in the bucket." prop="objectKey">
                            <el-input v-model="state.ruleForm.objectKey" placeholder="请输入The key of the file in the bucket." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="Whether the upload was successful. 1" prop="status">
                            <el-select v-model="state.ruleForm.status" placeholder="请选择Whether the upload was successful. 1" clearable>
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

<script setup lang="ts" name="droneLogsFileDialog">
    import constConfig from '/@/utils/constConfig';
    import { logsFileApi } from '/@/api/drone/logsfile';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const logsFileDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as LogsFileType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            fileId:{ required: true, message: "uuid不能为空", trigger: "blur" },
            name:{ required: true, message: "The name of the file in the bucket.不能为空", trigger: "blur" },
            size:{ required: true, message: "file size不能为空", trigger: "blur" },
            logsId:{ required: true, message: "The logs_id in the manage_device_logs table.不能为空", trigger: "blur" },
            deviceSn:{ required: true, message: "The sn of the device.不能为空", trigger: "blur" },
            fingerprint:{ required: true, message: "file fingerprint不能为空", trigger: "blur" },
            objectKey:{ required: true, message: "The key of the file in the bucket.不能为空", trigger: "blur" },
            status:{ required: true, message: "Whether the upload was successful. 1不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: LogsFileType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增Logs file information';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改Logs file information';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            logsFileDialogFormRef.value.clearValidate();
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
        logsFileDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    logsFileApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    logsFileApi().update(state.ruleForm).then(()=>{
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
