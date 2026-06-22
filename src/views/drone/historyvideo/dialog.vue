<template>
    <div class="drone-historyVideo-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="historyVideoDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="无人机编码" prop="dronesn">
                            <el-input v-model="state.ruleForm.dronesn" placeholder="请输入无人机编码" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="视频日期" prop="videoDate">
                            <el-input v-model="state.ruleForm.videoDate" placeholder="请输入视频日期" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="视频文件路径" prop="videoPath">
                            <el-input v-model="state.ruleForm.videoPath" placeholder="请输入视频文件路径" clearable></el-input>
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

<script setup lang="ts" name="droneHistoryVideoDialog">
    import constConfig from '/@/utils/constConfig';
    import { historyVideoApi } from '/@/api/drone/historyvideo';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);


    // 定义变量内容
    const historyVideoDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as HistoryVideoType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            dronesn:{ required: true, message: "无人机编码不能为空", trigger: "blur" },
            videoDate:{ required: true, message: "视频日期不能为空", trigger: "blur" },
            videoPath:{ required: true, message: "视频文件路径不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: HistoryVideoType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增无人机历史视频';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改无人机历史视频';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            historyVideoDialogFormRef.value.clearValidate();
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
        historyVideoDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    historyVideoApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    historyVideoApi().update(state.ruleForm).then(()=>{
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
