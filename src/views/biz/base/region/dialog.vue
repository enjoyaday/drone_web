<template>
    <div class="base-gmregion-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="gmregionDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
                <el-row :gutter="35">
                    <el-col :span="12" class="mb20">
                        <el-form-item label="名称" prop="name">
                            <el-input v-model="state.ruleForm.name" placeholder="请输入名称" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="父级区划代码" prop="pid">
                            <el-input v-model="state.ruleForm.pid" placeholder="请输入父级区划代码" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="省代码" prop="provinceCode">
                            <el-input v-model="state.ruleForm.provinceCode" placeholder="请输入省代码" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="市代码" prop="cityCode">
                            <el-input v-model="state.ruleForm.cityCode" placeholder="请输入市代码" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="区代码" prop="areaCode">
                            <el-input v-model="state.ruleForm.areaCode" placeholder="请输入区代码" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="街道代码" prop="streetCode">
                            <el-input v-model="state.ruleForm.streetCode" placeholder="请输入街道代码" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="居委/社区" prop="committeeCode">
                            <el-input v-model="state.ruleForm.committeeCode" placeholder="请输入居委/社区" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="简称" prop="shortName">
                            <el-input v-model="state.ruleForm.shortName" placeholder="请输入简称" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="区号" prop="cityNo">
                            <el-input v-model="state.ruleForm.cityNo" placeholder="请输入区号" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="纬度" prop="lat">
                            <el-input v-model="state.ruleForm.lat" placeholder="请输入纬度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="经度" prop="lng">
                            <el-input v-model="state.ruleForm.lng" placeholder="请输入经度" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="排序" prop="sort">
                            <el-input v-model="state.ruleForm.sort" placeholder="请输入排序" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="级别" prop="level">
                            <el-select v-model="state.ruleForm.level" placeholder="请选择级别" clearable>
                                <el-option
                                        v-for="dict in  regionLevelDict"
                                        :key="dict.value"
                                        :label="dict.label"
                                        :value="dict.value"
                                />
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

<script setup lang="ts" name="baseGmregionDialog">
    import constConfig from '/@/utils/constConfig';
    import { gmregionApi } from '/@/api/biz/base/region';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);

    const props = defineProps({
         regionLevelDict: {
            type: Array<any>,
            default: () => [],
        },
    });

    // 定义变量内容
    const gmregionDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as GmregionType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            id:{ required: true, message: "区划代码不能为空", trigger: "blur" },
            name:{ required: true, message: "名称不能为空", trigger: "blur" },
            pid:{ required: true, message: "父级区划代码不能为空", trigger: "blur" },
            provinceCode:{ required: true, message: "省代码不能为空", trigger: "blur" },
            cityCode:{ required: true, message: "市代码不能为空", trigger: "blur" },
            areaCode:{ required: true, message: "区代码不能为空", trigger: "blur" },
            streetCode:{ required: true, message: "街道代码不能为空", trigger: "blur" },
            committeeCode:{ required: true, message: "居委/社区不能为空", trigger: "blur" },
            shortName:{ required: true, message: "简称不能为空", trigger: "blur" },
            cityNo:{ required: true, message: "区号不能为空", trigger: "blur" },
            lat:{ required: true, message: "纬度不能为空", trigger: "blur" },
            lng:{ required: true, message: "经度不能为空", trigger: "blur" },
            sort:{ required: true, message: "排序不能为空", trigger: "blur" },
            level:{ required: true, message: "级别不能为空", trigger: "blur" },
            delFlag:{ required: true, message: "删除标记不能为空", trigger: "blur" },
        },
    });

    // 打开弹窗
    const openDialog = (type: string, row: GmregionType) => {
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增辖区管理';
            state.dialog.submitTxt = '新 增';
        } else {
            state.dialog.title = '修改辖区管理';
            state.dialog.submitTxt = '修 改';
            state.ruleForm.level += ''; // 确保级别为字符串类型
        }
        nextTick(() => {
            gmregionDialogFormRef.value.clearValidate();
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
        gmregionDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    gmregionApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    gmregionApi().update(state.ruleForm).then(()=>{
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
