<template>
    <div class="drone-mediaFile-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="mediaFileDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="12" class="mb20">
                        <el-form-item label="uuid" prop="fileId">
                            <el-input v-model="state.ruleForm.fileId" placeholder="请输入uuid" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The original name of the file." prop="fileName">
                            <el-input v-model="state.ruleForm.fileName" placeholder="请输入The original name of the file." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The path of the file." prop="filePath">
                            <el-input v-model="state.ruleForm.filePath" placeholder="请输入The path of the file." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The workspace to which the file belongs." prop="workspaceId">
                            <el-input v-model="state.ruleForm.workspaceId" placeholder="请输入The workspace to which the file belongs." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The fingerprint of the file. This property exists only for media files uploaded by Pilot." prop="fingerprint">
                            <el-input v-model="state.ruleForm.fingerprint" placeholder="请输入The fingerprint of the file. This property exists only for media files uploaded by Pilot." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The tiny fingerprint of the file. This property exists only for media files uploaded by Pilot." prop="tinnyFingerprint">
                            <el-input v-model="state.ruleForm.tinnyFingerprint" placeholder="请输入The tiny fingerprint of the file. This property exists only for media files uploaded by Pilot." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The key of the file in the bucket." prop="objectKey">
                            <el-input v-model="state.ruleForm.objectKey" placeholder="请输入The key of the file in the bucket." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="This property exists only for image files uploaded by Pilot. 0" prop="subFileType">
                            <el-select v-model="state.ruleForm.subFileType" placeholder="请选择This property exists only for image files uploaded by Pilot. 0" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="Whether is the original image." prop="isOriginal">
                            <el-input v-model="state.ruleForm.isOriginal" placeholder="请输入Whether is the original image." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The sn of the drone which create the file." prop="drone">
                            <el-input v-model="state.ruleForm.drone" placeholder="请输入The sn of the drone which create the file." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The name of the drone payload which create the file." prop="payload">
                            <el-input v-model="state.ruleForm.payload" placeholder="请输入The name of the drone payload which create the file." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The job_id in the wayline_job table. Whether the file belongs to the dock task." prop="jobId">
                            <el-input v-model="state.ruleForm.jobId" placeholder="请输入The job_id in the wayline_job table. Whether the file belongs to the dock task." clearable></el-input>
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

<script setup lang="ts" name="droneMediaFileDialog">
    import constConfig from '/@/utils/constConfig';
    import { mediaFileApi } from '/@/api/drone/mediafile';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const mediaFileDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as MediaFileType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            fileId:{ required: true, message: "uuid不能为空", trigger: "blur" },
            fileName:{ required: true, message: "The original name of the file.不能为空", trigger: "blur" },
            filePath:{ required: true, message: "The path of the file.不能为空", trigger: "blur" },
            workspaceId:{ required: true, message: "The workspace to which the file belongs.不能为空", trigger: "blur" },
            fingerprint:{ required: true, message: "The fingerprint of the file. This property exists only for media files uploaded by Pilot.不能为空", trigger: "blur" },
            tinnyFingerprint:{ required: true, message: "The tiny fingerprint of the file. This property exists only for media files uploaded by Pilot.不能为空", trigger: "blur" },
            objectKey:{ required: true, message: "The key of the file in the bucket.不能为空", trigger: "blur" },
            subFileType:{ required: true, message: "This property exists only for image files uploaded by Pilot. 0不能为空", trigger: "blur" },
            isOriginal:{ required: true, message: "Whether is the original image.不能为空", trigger: "blur" },
            drone:{ required: true, message: "The sn of the drone which create the file.不能为空", trigger: "blur" },
            payload:{ required: true, message: "The name of the drone payload which create the file.不能为空", trigger: "blur" },
            jobId:{ required: true, message: "The job_id in the wayline_job table. Whether the file belongs to the dock task.不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: MediaFileType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增Media file information';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改Media file information';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            mediaFileDialogFormRef.value.clearValidate();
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
        mediaFileDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    mediaFileApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    mediaFileApi().update(state.ruleForm).then(()=>{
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
