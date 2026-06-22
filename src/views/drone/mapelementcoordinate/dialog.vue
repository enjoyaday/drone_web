<template>
    <div class="drone-mapElementCoordinate-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="mapElementCoordinateDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The element_id in the logs_file table." prop="elementId">
                            <el-input v-model="state.ruleForm.elementId" placeholder="请输入The element_id in the logs_file table." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The longitude of this element." prop="longitude">
                            <el-input v-model="state.ruleForm.longitude" placeholder="请输入The longitude of this element." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The latitude of this element." prop="latitude">
                            <el-input v-model="state.ruleForm.latitude" placeholder="请输入The latitude of this element." clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="The altitude of this element. If the element is point, it is null." prop="altitude">
                            <el-input v-model="state.ruleForm.altitude" placeholder="请输入The altitude of this element. If the element is point, it is null." clearable></el-input>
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

<script setup lang="ts" name="droneMapElementCoordinateDialog">
    import constConfig from '/@/utils/constConfig';
    import { mapElementCoordinateApi } from '/@/api/drone/mapelementcoordinate';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);


    // 定义变量内容
    const mapElementCoordinateDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as MapElementCoordinateType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "不能为空", trigger: "blur" },
            elementId:{ required: true, message: "The element_id in the logs_file table.不能为空", trigger: "blur" },
            longitude:{ required: true, message: "The longitude of this element.不能为空", trigger: "blur" },
            latitude:{ required: true, message: "The latitude of this element.不能为空", trigger: "blur" },
            altitude:{ required: true, message: "The altitude of this element. If the element is point, it is null.不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: MapElementCoordinateType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增The coordinate information corresponding to the element.';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改The coordinate information corresponding to the element.';
            state.dialog.submitTxt = '修 改';
        }
        nextTick(() => {
            mapElementCoordinateDialogFormRef.value.clearValidate();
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
        mapElementCoordinateDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    mapElementCoordinateApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    mapElementCoordinateApi().update(state.ruleForm).then(()=>{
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
