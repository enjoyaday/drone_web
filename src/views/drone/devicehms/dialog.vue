<template>
    <div class="drone-deviceHms-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="deviceHmsDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="uuid" prop="hmsId">
                            <el-input v-model="state.ruleForm.hmsId" placeholder="请输入uuid" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The tid when the device reports the hms message." prop="tid">
                            <el-input v-model="state.ruleForm.tid" placeholder="请输入The tid when the device reports the hms message." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The bid when the device reports the hms message." prop="bid">
                            <el-input v-model="state.ruleForm.bid" placeholder="请输入The bid when the device reports the hms message." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="Which device reported the message." prop="sn">
                            <el-input v-model="state.ruleForm.sn" placeholder="请输入Which device reported the message." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="hms level. 0" prop="level">
                            <el-select v-model="state.ruleForm.level" placeholder="请选择hms level. 0" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="Which module's message. 0" prop="module">
                            <el-select v-model="state.ruleForm.module" placeholder="请选择Which module's message. 0" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The key of the hms message, according to which the message text is obtained." prop="hmsKey">
                            <el-input v-model="state.ruleForm.hmsKey" placeholder="请输入The key of the hms message, according to which the message text is obtained." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="Chinese message." prop="messageZh">
                            <el-input v-model="state.ruleForm.messageZh" placeholder="请输入Chinese message." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="English message." prop="messageEn">
                            <el-input v-model="state.ruleForm.messageEn" placeholder="请输入English message." clearable></el-input>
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

<script setup lang="ts" name="droneDeviceHmsDialog">
    import constConfig from '/@/utils/constConfig';
    import { deviceHmsApi } from '/@/api/drone/devicehms';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const deviceHmsDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as DeviceHmsType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            hmsId:{ required: true, message: "uuid不能为空", trigger: "blur" },
            tid:{ required: true, message: "The tid when the device reports the hms message.不能为空", trigger: "blur" },
            bid:{ required: true, message: "The bid when the device reports the hms message.不能为空", trigger: "blur" },
            sn:{ required: true, message: "Which device reported the message.不能为空", trigger: "blur" },
            level:{ required: true, message: "hms level. 0不能为空", trigger: "blur" },
            module:{ required: true, message: "Which module's message. 0不能为空", trigger: "blur" },
            hmsKey:{ required: true, message: "The key of the hms message, according to which the message text is obtained.不能为空", trigger: "blur" },
            messageZh:{ required: true, message: "Chinese message.不能为空", trigger: "blur" },
            messageEn:{ required: true, message: "English message.不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: DeviceHmsType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增Device';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改Device';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            deviceHmsDialogFormRef.value.clearValidate();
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
        deviceHmsDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    deviceHmsApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    deviceHmsApi().update(state.ruleForm).then(()=>{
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
