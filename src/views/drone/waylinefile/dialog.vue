<template>
    <div class="drone-waylineFile-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="waylineFileDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="12" class="mb20">
                        <el-form-item label="wayline name" prop="name">
                            <el-input v-model="state.ruleForm.name" placeholder="请输入wayline name" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="uuid" prop="waylineId">
                            <el-input v-model="state.ruleForm.waylineId" placeholder="请输入uuid" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="device product enum. format" prop="droneModelKey">
                            <el-select v-model="state.ruleForm.droneModelKey" placeholder="请选择device product enum. format" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="payload product enum. format" prop="payloadModelKeys">
                            <el-select v-model="state.ruleForm.payloadModelKeys" placeholder="请选择payload product enum. format" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="Which workspace the current wayline belongs to." prop="workspaceId">
                            <el-input v-model="state.ruleForm.workspaceId" placeholder="请输入Which workspace the current wayline belongs to." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The md5 of the wayline file." prop="sign">
                            <el-input v-model="state.ruleForm.sign" placeholder="请输入The md5 of the wayline file." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="Whether the file is favorited or not." prop="favorited">
                            <el-input v-model="state.ruleForm.favorited" placeholder="请输入Whether the file is favorited or not." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="wayline file template type. 0" prop="templateTypes">
                            <el-select v-model="state.ruleForm.templateTypes" placeholder="请选择wayline file template type. 0" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The key of the file in the bucket." prop="objectKey">
                            <el-input v-model="state.ruleForm.objectKey" placeholder="请输入The key of the file in the bucket." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="The name of the creator." prop="userName">
                            <el-input v-model="state.ruleForm.userName" placeholder="请输入The name of the creator." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="" prop="droneSn">
                            <el-input v-model="state.ruleForm.droneSn" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="" prop="linejson">
                            <el-input v-model="state.ruleForm.linejson" placeholder="请输入" clearable></el-input>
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

<script setup lang="ts" name="droneWaylineFileDialog">
    import constConfig from '/@/utils/constConfig';
    import { waylineFileApi } from '/@/api/drone/waylinefile';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const waylineFileDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as WaylineFileType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            name:{ required: true, message: "wayline name不能为空", trigger: "blur" },
            waylineId:{ required: true, message: "uuid不能为空", trigger: "blur" },
            droneModelKey:{ required: true, message: "device product enum. format不能为空", trigger: "blur" },
            payloadModelKeys:{ required: true, message: "payload product enum. format不能为空", trigger: "blur" },
            workspaceId:{ required: true, message: "Which workspace the current wayline belongs to.不能为空", trigger: "blur" },
            sign:{ required: true, message: "The md5 of the wayline file.不能为空", trigger: "blur" },
            favorited:{ required: true, message: "Whether the file is favorited or not.不能为空", trigger: "blur" },
            templateTypes:{ required: true, message: "wayline file template type. 0不能为空", trigger: "blur" },
            objectKey:{ required: true, message: "The key of the file in the bucket.不能为空", trigger: "blur" },
            userName:{ required: true, message: "The name of the creator.不能为空", trigger: "blur" },
            droneSn:{ required: true, message: "不能为空", trigger: "blur" },
            linejson:{ required: true, message: "不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: WaylineFileType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增Wayline file information';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改Wayline file information';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            waylineFileDialogFormRef.value.clearValidate();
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
        waylineFileDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    waylineFileApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    waylineFileApi().update(state.ruleForm).then(()=>{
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
