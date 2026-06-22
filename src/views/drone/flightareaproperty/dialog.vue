<template>
    <div class="drone-flightAreaProperty-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="flightAreaPropertyDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="elementId">
                            <el-input v-model="state.ruleForm.elementId" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="dfence/nfz" prop="type">
                            <el-input v-model="state.ruleForm.type" placeholder="请输入dfence/nfz" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="" prop="enable">
                            <el-input v-model="state.ruleForm.enable" placeholder="请输入" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="options" prop="subType">
                            <el-select v-model="state.ruleForm.subType" placeholder="请选择options" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="unit" prop="radius">
                            <el-select v-model="state.ruleForm.radius" placeholder="请选择unit" clearable>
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

<script setup lang="ts" name="droneFlightAreaPropertyDialog">
    import constConfig from '/@/utils/constConfig';
    import { flightAreaPropertyApi } from '/@/api/drone/flightareaproperty';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const flightAreaPropertyDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as FlightAreaPropertyType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            elementId:{ required: true, message: "不能为空", trigger: "blur" },
            type:{ required: true, message: "dfence/nfz不能为空", trigger: "blur" },
            enable:{ required: true, message: "不能为空", trigger: "blur" },
            subType:{ required: true, message: "options不能为空", trigger: "blur" },
            radius:{ required: true, message: "unit不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: FlightAreaPropertyType) => {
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
            flightAreaPropertyDialogFormRef.value.clearValidate();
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
        flightAreaPropertyDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    flightAreaPropertyApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    flightAreaPropertyApi().update(state.ruleForm).then(()=>{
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
