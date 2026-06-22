<template>
    <div class="base-gmnumber-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="gmnumberDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="分区" prop="area">
                            <el-select v-model="state.ruleForm.area" placeholder="请选择分区" clearable>
                                <el-option
                                        v-for="dict in mwregionDict"
                                        :key="dict.value"
                                        :label="dict.label"
                                        :value="dict.value"
                                />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="排号" prop="rowNum">
                            <el-select v-model="state.ruleForm.rowNum" placeholder="请选择排号" clearable>
                                <el-option
                                        v-for="dict in mwrownumDict"
                                        :key="dict.value"
                                        :label="dict.label"
                                        :value="dict.value"
                                />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="编号" prop="num">
                            <el-input v-model="state.ruleForm.num" placeholder="请输入编号" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <!-- <el-col :span="24" class="mb20">
                        <el-form-item label="申请人编码" prop="applyId">
                            <el-input v-model="state.ruleForm.applyId" placeholder="请输入申请人编码" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="状态" prop="status">
                            <el-select v-model="state.ruleForm.status" placeholder="请选择状态" clearable>
                                <el-option
                                        v-for="dict in mwstatusDict"
                                        :key="dict.value"
                                        :label="dict.label"
                                        :value="dict.value"
                                />
                            </el-select>
                        </el-form-item>
                    </el-col> -->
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

<script setup lang="ts" name="baseGmnumberDialog">
    import constConfig from '/@/utils/constConfig';
    import { gmnumberApi } from '/@/api/biz/base';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
        mwregionDict: {
            type: Array<any>,
            default: () => [],
        },
        mwrownumDict: {
            type: Array<any>,
            default: () => [],
        },
        mwstatusDict: {
            type: Array<any>,
            default: () => [],
        },
    });

    // 定义变量内容
    const gmnumberDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as GmnumberType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            area:{ required: true, message: "分区不能为空", trigger: "blur" },
            rowNum:{ required: true, message: "排号不能为空", trigger: "blur" },
            num:{ required: true, message: "编号不能为空", trigger: "blur" },
            applyId:{ required: true, message: "申请人编码不能为空", trigger: "blur" },
            status:{ required: true, message: "状态不能为空", trigger: "blur" },
            delFlag:{ required: true, message: "删除标识不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: GmnumberType) => {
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
            gmnumberDialogFormRef.value.clearValidate();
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
        gmnumberDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    gmnumberApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    gmnumberApi().update(state.ruleForm).then(()=>{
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
