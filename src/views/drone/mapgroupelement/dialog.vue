<template>
    <div class="drone-mapGroupElement-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="mapGroupElementDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="uuid" prop="elementId">
                            <el-input v-model="state.ruleForm.elementId" placeholder="请输入uuid" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The name of the element." prop="elementName">
                            <el-input v-model="state.ruleForm.elementName" placeholder="请输入The name of the element." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="It no longer works." prop="display">
                            <el-input v-model="state.ruleForm.display" placeholder="请输入It no longer works." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The group_id in the map_group table." prop="groupId">
                            <el-input v-model="state.ruleForm.groupId" placeholder="请输入The group_id in the map_group table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="element type. 0" prop="elementType">
                            <el-select v-model="state.ruleForm.elementType" placeholder="请选择element type. 0" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The name of the creator." prop="username">
                            <el-input v-model="state.ruleForm.username" placeholder="请输入The name of the creator." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The color of the element. Hexadecimal." prop="color">
                            <el-input v-model="state.ruleForm.color" placeholder="请输入The color of the element. Hexadecimal." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="Whether it is on the ground. 1" prop="clampToGround">
                            <el-select v-model="state.ruleForm.clampToGround" placeholder="请选择Whether it is on the ground. 1" clearable>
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

<script setup lang="ts" name="droneMapGroupElementDialog">
    import constConfig from '/@/utils/constConfig';
    import { mapGroupElementApi } from '/@/api/drone/mapgroupelement';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const mapGroupElementDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as MapGroupElementType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            elementId:{ required: true, message: "uuid不能为空", trigger: "blur" },
            elementName:{ required: true, message: "The name of the element.不能为空", trigger: "blur" },
            display:{ required: true, message: "It no longer works.不能为空", trigger: "blur" },
            groupId:{ required: true, message: "The group_id in the map_group table.不能为空", trigger: "blur" },
            elementType:{ required: true, message: "element type. 0不能为空", trigger: "blur" },
            username:{ required: true, message: "The name of the creator.不能为空", trigger: "blur" },
            color:{ required: true, message: "The color of the element. Hexadecimal.不能为空", trigger: "blur" },
            clampToGround:{ required: true, message: "Whether it is on the ground. 1不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: MapGroupElementType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增Information about the element corresponding to the group.';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改Information about the element corresponding to the group.';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            mapGroupElementDialogFormRef.value.clearValidate();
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
        mapGroupElementDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    mapGroupElementApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    mapGroupElementApi().update(state.ruleForm).then(()=>{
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
