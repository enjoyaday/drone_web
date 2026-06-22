<template>
    <div class="drone-logsFileIndex-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="logsFileIndexDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The file index reported by the dock." prop="bootIndex">
                            <el-input v-model="state.ruleForm.bootIndex" placeholder="请输入The file index reported by the dock." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The file_id in the logs_file table." prop="fileId">
                            <el-input v-model="state.ruleForm.fileId" placeholder="请输入The file_id in the logs_file table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The file start time reported by the dock." prop="startTime">
                            <el-input v-model="state.ruleForm.startTime" placeholder="请输入The file start time reported by the dock." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The file end time reported by the dock." prop="endTime">
                            <el-input v-model="state.ruleForm.endTime" placeholder="请输入The file end time reported by the dock." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The file size reported by the dock." prop="size">
                            <el-input v-model="state.ruleForm.size" placeholder="请输入The file size reported by the dock." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The sn of the device." prop="deviceSn">
                            <el-input v-model="state.ruleForm.deviceSn" placeholder="请输入The sn of the device." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="This parameter corresponds to the domain in the device dictionary table." prop="domain">
                            <el-input v-model="state.ruleForm.domain" placeholder="请输入This parameter corresponds to the domain in the device dictionary table." clearable></el-input>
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

<script setup lang="ts" name="droneLogsFileIndexDialog">
    import constConfig from '/@/utils/constConfig';
    import { logsFileIndexApi } from '/@/api/drone/logsfileindex';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);


    // 定义变量内容
    const logsFileIndexDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as LogsFileIndexType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            bootIndex:{ required: true, message: "The file index reported by the dock.不能为空", trigger: "blur" },
            fileId:{ required: true, message: "The file_id in the logs_file table.不能为空", trigger: "blur" },
            startTime:{ required: true, message: "The file start time reported by the dock.不能为空", trigger: "blur" },
            endTime:{ required: true, message: "The file end time reported by the dock.不能为空", trigger: "blur" },
            size:{ required: true, message: "The file size reported by the dock.不能为空", trigger: "blur" },
            deviceSn:{ required: true, message: "The sn of the device.不能为空", trigger: "blur" },
            domain:{ required: true, message: "This parameter corresponds to the domain in the device dictionary table.不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: LogsFileIndexType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增The boot index table corresponding to the logs file.';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改The boot index table corresponding to the logs file.';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            logsFileIndexDialogFormRef.value.clearValidate();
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
        logsFileIndexDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    logsFileIndexApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    logsFileIndexApi().update(state.ruleForm).then(()=>{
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
