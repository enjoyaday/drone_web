<template>
    <div class="drone-deviceLogs-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="deviceLogsDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="uuid" prop="logsId">
                            <el-input v-model="state.ruleForm.logsId" placeholder="请输入uuid" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The name of the creator." prop="username">
                            <el-input v-model="state.ruleForm.username" placeholder="请输入The name of the creator." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The sn of the device." prop="deviceSn">
                            <el-input v-model="state.ruleForm.deviceSn" placeholder="请输入The sn of the device." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="A description of the log issue." prop="logsInfo">
                            <el-input v-model="state.ruleForm.logsInfo" placeholder="请输入A description of the log issue." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The time when the logging problem occurred." prop="happenTime">
                            <el-input v-model="state.ruleForm.happenTime" placeholder="请输入The time when the logging problem occurred." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="1" prop="status">
                            <el-select v-model="state.ruleForm.status" placeholder="请选择1" clearable>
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

<script setup lang="ts" name="droneDeviceLogsDialog">
    import constConfig from '/@/utils/constConfig';
    import { deviceLogsApi } from '/@/api/drone/devicelogs';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const deviceLogsDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as DeviceLogsType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            logsId:{ required: true, message: "uuid不能为空", trigger: "blur" },
            username:{ required: true, message: "The name of the creator.不能为空", trigger: "blur" },
            deviceSn:{ required: true, message: "The sn of the device.不能为空", trigger: "blur" },
            logsInfo:{ required: true, message: "A description of the log issue.不能为空", trigger: "blur" },
            happenTime:{ required: true, message: "The time when the logging problem occurred.不能为空", trigger: "blur" },
            status:{ required: true, message: "1不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: DeviceLogsType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增Log for uploading logs';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改Log for uploading logs';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            deviceLogsDialogFormRef.value.clearValidate();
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
        deviceLogsDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    deviceLogsApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    deviceLogsApi().update(state.ruleForm).then(()=>{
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
