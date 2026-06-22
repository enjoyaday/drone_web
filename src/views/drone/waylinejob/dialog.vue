<template>
    <div class="drone-waylineJob-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="waylineJobDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="12" class="mb20">
                        <el-form-item label="uuid" prop="jobId">
                            <el-input v-model="state.ruleForm.jobId" placeholder="请输入uuid" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The name of the job." prop="name">
                            <el-input v-model="state.ruleForm.name" placeholder="请输入The name of the job." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The wayline file used for this job." prop="fileId">
                            <el-input v-model="state.ruleForm.fileId" placeholder="请输入The wayline file used for this job." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="Which dock executes the job." prop="dockSn">
                            <el-input v-model="state.ruleForm.dockSn" placeholder="请输入Which dock executes the job." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="Which workspace the current job belongs to." prop="workspaceId">
                            <el-input v-model="state.ruleForm.workspaceId" placeholder="请输入Which workspace the current job belongs to." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="" prop="taskType">
                            <el-input v-model="state.ruleForm.taskType" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The template type of the wayline." prop="waylineType">
                            <el-input v-model="state.ruleForm.waylineType" placeholder="请输入The template type of the wayline." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="actual begin time" prop="executeTime">
                            <el-input v-model="state.ruleForm.executeTime" placeholder="请输入actual begin time" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="actual end time" prop="completedTime">
                            <el-input v-model="state.ruleForm.completedTime" placeholder="请输入actual end time" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The name of the creator." prop="username">
                            <el-input v-model="state.ruleForm.username" placeholder="请输入The name of the creator." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="planned begin time" prop="beginTime">
                            <el-input v-model="state.ruleForm.beginTime" placeholder="请输入planned begin time" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="planned end time" prop="endTime">
                            <el-input v-model="state.ruleForm.endTime" placeholder="请输入planned end time" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="" prop="errorCode">
                            <el-input v-model="state.ruleForm.errorCode" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="1" prop="status">
                            <el-select v-model="state.ruleForm.status" placeholder="请选择1" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="return to home altitude. min" prop="rthAltitude">
                            <el-select v-model="state.ruleForm.rthAltitude" placeholder="请选择return to home altitude. min" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="out of control action. 0" prop="outOfControl">
                            <el-select v-model="state.ruleForm.outOfControl" placeholder="请选择out of control action. 0" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="" prop="mediaCount">
                            <el-input v-model="state.ruleForm.mediaCount" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="" prop="parentId">
                            <el-input v-model="state.ruleForm.parentId" placeholder="请输入" clearable></el-input>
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

<script setup lang="ts" name="droneWaylineJobDialog">
    import constConfig from '/@/utils/constConfig';
    import { waylineJobApi } from '/@/api/drone/waylinejob';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const waylineJobDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as WaylineJobType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            jobId:{ required: true, message: "uuid不能为空", trigger: "blur" },
            name:{ required: true, message: "The name of the job.不能为空", trigger: "blur" },
            fileId:{ required: true, message: "The wayline file used for this job.不能为空", trigger: "blur" },
            dockSn:{ required: true, message: "Which dock executes the job.不能为空", trigger: "blur" },
            workspaceId:{ required: true, message: "Which workspace the current job belongs to.不能为空", trigger: "blur" },
            taskType:{ required: true, message: "不能为空", trigger: "blur" },
            waylineType:{ required: true, message: "The template type of the wayline.不能为空", trigger: "blur" },
            executeTime:{ required: true, message: "actual begin time不能为空", trigger: "blur" },
            completedTime:{ required: true, message: "actual end time不能为空", trigger: "blur" },
            username:{ required: true, message: "The name of the creator.不能为空", trigger: "blur" },
            beginTime:{ required: true, message: "planned begin time不能为空", trigger: "blur" },
            endTime:{ required: true, message: "planned end time不能为空", trigger: "blur" },
            errorCode:{ required: true, message: "不能为空", trigger: "blur" },
            status:{ required: true, message: "1不能为空", trigger: "blur" },
            rthAltitude:{ required: true, message: "return to home altitude. min不能为空", trigger: "blur" },
            outOfControl:{ required: true, message: "out of control action. 0不能为空", trigger: "blur" },
            mediaCount:{ required: true, message: "不能为空", trigger: "blur" },
            parentId:{ required: true, message: "不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: WaylineJobType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增Wayline mission information of the dock.';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改Wayline mission information of the dock.';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            waylineJobDialogFormRef.value.clearValidate();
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
        waylineJobDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    waylineJobApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    waylineJobApi().update(state.ruleForm).then(()=>{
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
