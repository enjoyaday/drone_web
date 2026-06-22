<template>
    <div class="drone-deviceDictionary-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="deviceDictionaryDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="This parameter corresponds to the domain in the Product Type section of the document. 0" prop="domain">
                            <el-select v-model="state.ruleForm.domain" placeholder="请选择This parameter corresponds to the domain in the Product Type section of the document. 0" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="This parameter corresponds to the type in the Product Type section of the document." prop="deviceType">
                            <el-input v-model="state.ruleForm.deviceType" placeholder="请输入This parameter corresponds to the type in the Product Type section of the document." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="This parameter corresponds to the sub_type in the Product Type section of the document." prop="subType">
                            <el-input v-model="state.ruleForm.subType" placeholder="请输入This parameter corresponds to the sub_type in the Product Type section of the document." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="This parameter corresponds to the name in the Product Type section of the document." prop="deviceName">
                            <el-input v-model="state.ruleForm.deviceName" placeholder="请输入This parameter corresponds to the name in the Product Type section of the document." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="remark" prop="deviceDesc">
                            <el-input v-model="state.ruleForm.deviceDesc" placeholder="请输入remark" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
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

<script setup lang="ts" name="droneDeviceDictionaryDialog">
    import constConfig from '/@/utils/constConfig';
    import { deviceDictionaryApi } from '/@/api/drone/devicedictionary';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const deviceDictionaryDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as DeviceDictionaryType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            domain:{ required: true, message: "This parameter corresponds to the domain in the Product Type section of the document. 0不能为空", trigger: "blur" },
            deviceType:{ required: true, message: "This parameter corresponds to the type in the Product Type section of the document.不能为空", trigger: "blur" },
            subType:{ required: true, message: "This parameter corresponds to the sub_type in the Product Type section of the document.不能为空", trigger: "blur" },
            deviceName:{ required: true, message: "This parameter corresponds to the name in the Product Type section of the document.不能为空", trigger: "blur" },
            deviceDesc:{ required: true, message: "remark不能为空", trigger: "blur" },
            parentId:{ required: true, message: "不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: DeviceDictionaryType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增Device product enum';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改Device product enum';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            deviceDictionaryDialogFormRef.value.clearValidate();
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
        deviceDictionaryDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    deviceDictionaryApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    deviceDictionaryApi().update(state.ruleForm).then(()=>{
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
