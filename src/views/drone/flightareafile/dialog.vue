<template>
    <div class="drone-flightAreaFile-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="flightAreaFileDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="fileId">
                            <el-input v-model="state.ruleForm.fileId" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="workspaceId">
                            <el-input v-model="state.ruleForm.workspaceId" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="name">
                            <el-input v-model="state.ruleForm.name" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="objectKey">
                            <el-input v-model="state.ruleForm.objectKey" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="sha256" prop="sign">
                            <el-input v-model="state.ruleForm.sign" placeholder="请输入sha256" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="size">
                            <el-input v-model="state.ruleForm.size" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The latest version？" prop="latest">
                            <el-input v-model="state.ruleForm.latest" placeholder="请输入The latest version？" clearable></el-input>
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

<script setup lang="ts" name="droneFlightAreaFileDialog">
    import constConfig from '/@/utils/constConfig';
    import { flightAreaFileApi } from '/@/api/drone/flightareafile';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);


    // 定义变量内容
    const flightAreaFileDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as FlightAreaFileType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            fileId:{ required: true, message: "不能为空", trigger: "blur" },
            workspaceId:{ required: true, message: "不能为空", trigger: "blur" },
            name:{ required: true, message: "不能为空", trigger: "blur" },
            objectKey:{ required: true, message: "不能为空", trigger: "blur" },
            sign:{ required: true, message: "sha256不能为空", trigger: "blur" },
            size:{ required: true, message: "不能为空", trigger: "blur" },
            latest:{ required: true, message: "The latest version？不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: FlightAreaFileType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            flightAreaFileDialogFormRef.value.clearValidate();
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
        flightAreaFileDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    flightAreaFileApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    flightAreaFileApi().update(state.ruleForm).then(()=>{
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
