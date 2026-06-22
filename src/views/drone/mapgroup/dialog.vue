<template>
    <div class="drone-mapGroup-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="mapGroupDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="uuid" prop="groupId">
                            <el-input v-model="state.ruleForm.groupId" placeholder="请输入uuid" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The name of the group." prop="groupName">
                            <el-input v-model="state.ruleForm.groupName" placeholder="请输入The name of the group." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The type of the group. 0" prop="groupType">
                            <el-select v-model="state.ruleForm.groupType" placeholder="请选择The type of the group. 0" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The workspace_id in the manage_workspace table." prop="workspaceId">
                            <el-input v-model="state.ruleForm.workspaceId" placeholder="请输入The workspace_id in the manage_workspace table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="element group distributed status. Only data with value 1 is displayed on the pilot map. 1" prop="isDistributed">
                            <el-select v-model="state.ruleForm.isDistributed" placeholder="请选择element group distributed status. Only data with value 1 is displayed on the pilot map. 1" clearable>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="Whether to lock. If locked, the elements under this element group cannot be deleted and modified. 1" prop="isLock">
                            <el-select v-model="state.ruleForm.isLock" placeholder="请选择Whether to lock. If locked, the elements under this element group cannot be deleted and modified. 1" clearable>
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

<script setup lang="ts" name="droneMapGroupDialog">
    import constConfig from '/@/utils/constConfig';
    import { mapGroupApi } from '/@/api/drone/mapgroup';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
    });

    // 定义变量内容
    const mapGroupDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as MapGroupType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            groupId:{ required: true, message: "uuid不能为空", trigger: "blur" },
            groupName:{ required: true, message: "The name of the group.不能为空", trigger: "blur" },
            groupType:{ required: true, message: "The type of the group. 0不能为空", trigger: "blur" },
            workspaceId:{ required: true, message: "The workspace_id in the manage_workspace table.不能为空", trigger: "blur" },
            isDistributed:{ required: true, message: "element group distributed status. Only data with value 1 is displayed on the pilot map. 1不能为空", trigger: "blur" },
            isLock:{ required: true, message: "Whether to lock. If locked, the elements under this element group cannot be deleted and modified. 1不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: MapGroupType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增The group information of the map element.';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改The group information of the map element.';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            mapGroupDialogFormRef.value.clearValidate();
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
        mapGroupDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    mapGroupApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    mapGroupApi().update(state.ruleForm).then(()=>{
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
