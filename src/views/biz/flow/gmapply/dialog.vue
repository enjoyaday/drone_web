<template>
    <div class="flow-gmapply-dialog-container">
        <el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="gmapplyDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="130px">
                <el-row :gutter="35">
                    <el-divider content-position="left">申请人信息</el-divider>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="申请人姓名" prop="applyName">
                            <el-input v-model="state.ruleForm.applyName" :disabled="state.disabled" placeholder="请输入申请人姓名" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="申请人身份证号" prop="applyIdcard">
                            <el-input v-model="state.ruleForm.applyIdcard" :disabled="state.disabled" placeholder="请输入申请人身份证号" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="申请人电话" prop="applyPhone">
                            <el-input v-model="state.ruleForm.applyPhone" :disabled="state.disabled" placeholder="请输入申请人电话" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="申请人地址" prop="applyAddress">
                            <el-input v-model="state.ruleForm.applyAddress" :disabled="state.disabled" placeholder="请输入申请人地址" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-divider content-position="left">入葬人信息</el-divider>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人姓名" prop="burialName">
                            <el-input v-model="state.ruleForm.burialName" :disabled="state.disabled" placeholder="请输入入葬人姓名" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人身份证号" prop="burialIdcard">
                            <el-input v-model="state.ruleForm.burialIdcard" :disabled="state.disabled" placeholder="请输入入葬人身份证号" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <!-- <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人性别" prop="burialSex">
                            <el-input v-model="state.ruleForm.burialSex" :disabled="state.disabled" placeholder="请输入入葬人性别" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人年龄" prop="burialAge">
                            <el-input v-model="state.ruleForm.burialAge" :disabled="state.disabled" placeholder="请输入入葬人年龄" clearable></el-input>
                        </el-form-item>
                    </el-col> -->
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人死亡原因" prop="burialDieReason">
                            <el-select v-model="state.ruleForm.burialDieReason" :disabled="state.disabled" placeholder="请选择" clearable class="w100">
								<el-option v-for="dict in dieReasonDict" :key="dict.value" :label="dict.label" :value="dict.value"></el-option>
							</el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人所属辖区" prop="regionId">
                            <el-select v-model="state.ruleForm.regionId" :disabled="state.disabled" placeholder="请选择" clearable class="w100">
								<el-option v-for="dict in regionDict" :key="dict.value" :label="dict.label" :value="dict.value"></el-option>
							</el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="是否殡葬求助" prop="burialRescue">
                            <el-switch v-model="state.ruleForm.burialRescue" :disabled="state.disabled" inline-prompt active-text="是" inactive-text="否"
                                active-value="1" inactive-value="0"></el-switch>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="申葬方式" prop="burialType">
                            <el-select v-model="state.ruleForm.burialType" :disabled="state.disabled" placeholder="请选择" clearable class="w100">
								<el-option v-for="dict in shenzangTypeDict" :key="dict.value" :label="dict.label" :value="dict.value"></el-option>
							</el-select>
                        </el-form-item>
                    </el-col>
                    <el-divider content-position="left">上传审批资料</el-divider>
                    <!-- <el-col :span="12" class="mb20">
                        <el-form-item label="审批表" prop="approvalForm">
                            <el-upload v-model:file-list="approvalFormFile" 
                                accept="image/*,.pdf"
                                :action="gmapplyApi().upload"
                                :on-success="approvalFormHandleSuccess" 
                                :before-upload="commonBeforeUpload"
                                :on-preview="approvalFormHandlePreview"
                                :on-remove="approvalFormHandleRemove"
                                :limit="1">
                                <el-button type="primary" :disabled="approvalFormFile.length >= 1">上传文件</el-button>
                                <template #tip>
                                    <div class="el-upload__tip">
                                        上传图片或PDF文件，且不超过5M
                                    </div>
                                </template>`
                            </el-upload>
                            <el-dialog v-model="approvalFormVisible">
                                <img w-full :src="approvalFormUrl" alt="Preview Image" />
                            </el-dialog>
                        </el-form-item>
                    </el-col> -->
                    <el-col :span="12" class="mb20">
                        <el-form-item label="本人及及逝者户口簿" prop="identificationPaper">
                            <el-upload v-model:file-list="commonFile.identificationPaper" 
                                accept="image/*"
                                list-type="picture"
                                :action="gmapplyApi().upload"
                                :on-success="(response:any) =>{commonHandleSuccess(response, 'identificationPaper')}" 
                                :before-upload="commonBeforeUpload"
                                :on-preview="(uploadFile:any) => {commonHandlePreview(uploadFile, 'identificationPaper')}"
                                :on-remove="(uploadFile:any, uploadFiles:any) => {commonRemove(uploadFile, uploadFiles, 'identificationPaper')}"
                                :limit="6">
                                <el-button type="primary" :disabled="commonFile?.identificationPaper?.length >= 6">上传文件</el-button>
                                <template #tip>
                                    <div class="el-upload__tip">
                                        上传图片或PDF文件，且不超过5M
                                    </div>
                                </template>`
                            </el-upload>
                            <el-dialog v-model="commonVisible.identificationPaper" title="预览图片" width="50%">
                                <img w-full :src="commonUrl.identificationPaper" alt="Preview Image" />
                            </el-dialog>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="本人及及逝者身份证证件" prop="householdCancellation">
                            <el-upload v-model:file-list="commonFile.householdCancellation" 
                                accept="image/*"
                                list-type="picture"
                                :action="gmapplyApi().upload"
                                :on-success="(response:any) =>{commonHandleSuccess(response, 'householdCancellation')}" 
                                :before-upload="commonBeforeUpload"
                                :on-preview="(uploadFile:any) => {commonHandlePreview(uploadFile, 'householdCancellation')}"
                                :on-remove="(uploadFile:any, uploadFiles:any) => {commonRemove(uploadFile, uploadFiles, 'householdCancellation')}"
                                :limit="6">
                                <el-button type="primary" :disabled="commonFile?.householdCancellation?.length >= 6">上传文件</el-button>
                                <template #tip>
                                    <div class="el-upload__tip">
                                        上传图片或PDF文件，且不超过5M
                                    </div>
                                </template>`
                            </el-upload>
                            <el-dialog v-model="commonVisible.householdCancellation" title="预览图片" width="50%">
                                <img w-full :src="commonUrl.householdCancellation" alt="Preview Image" />
                            </el-dialog>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="逝者暂住证" prop="burialResidencePermit">
                            <el-upload v-model:file-list="commonFile.burialResidencePermit" 
                                accept="image/*"
                                list-type="picture"
                                :action="gmapplyApi().upload"
                                :on-success="(response:any) =>{commonHandleSuccess(response, 'burialResidencePermit')}" 
                                :before-upload="commonBeforeUpload"
                                :on-preview="(uploadFile:any) => {commonHandlePreview(uploadFile, 'burialResidencePermit')}"
                                :on-remove="(uploadFile:any, uploadFiles:any) => {commonRemove(uploadFile, uploadFiles, 'burialResidencePermit')}"
                                :limit="6">
                                <el-button type="primary" :disabled="commonFile?.burialResidencePermit?.length >= 6">上传文件</el-button>
                                <template #tip>
                                    <div class="el-upload__tip">
                                        上传图片或PDF文件，且不超过5M
                                    </div>
                                </template>`
                            </el-upload>
                            <el-dialog v-model="commonVisible.burialResidencePermit" title="预览图片" width="50%">
                                <img w-full :src="commonUrl.burialResidencePermit" alt="Preview Image" />
                            </el-dialog>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="逝者社保证明" prop="burialSocialSecurity">
                            <el-upload v-model:file-list="commonFile.burialSocialSecurity" 
                                accept="image/*"
                                list-type="picture"
                                :action="gmapplyApi().upload"
                                :on-success="(response:any) =>{commonHandleSuccess(response, 'burialSocialSecurity')}" 
                                :before-upload="commonBeforeUpload"
                                :on-preview="(uploadFile:any) => {commonHandlePreview(uploadFile, 'burialSocialSecurity')}"
                                :on-remove="(uploadFile:any, uploadFiles:any) => {commonRemove(uploadFile, uploadFiles, 'burialSocialSecurity')}"
                                :limit="6">
                                <el-button type="primary" :disabled="commonFile?.burialSocialSecurity?.length >= 6">上传文件</el-button>
                                <template #tip>
                                    <div class="el-upload__tip">
                                        上传图片或PDF文件，且不超过5M
                                    </div>
                                </template>`
                            </el-upload>
                            <el-dialog v-model="commonVisible.burialSocialSecurity" title="预览图片" width="50%">
                                <img w-full :src="commonUrl.burialSocialSecurity" alt="Preview Image" />
                            </el-dialog>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="死亡医学证明" prop="applyCertificate">
                            <el-upload v-model:file-list="commonFile.applyCertificate" 
                                accept="image/*"
                                list-type="picture"
                                :action="gmapplyApi().upload"
                                :on-success="(response:any) =>{commonHandleSuccess(response, 'applyCertificate')}" 
                                :before-upload="commonBeforeUpload"
                                :on-preview="(uploadFile:any) => {commonHandlePreview(uploadFile, 'applyCertificate')}"
                                :on-remove="(uploadFile:any, uploadFiles:any) => {commonRemove(uploadFile, uploadFiles, 'applyCertificate')}"
                                :limit="1">
                                <el-button type="primary" :disabled="commonFile?.applyCertificate?.length >= 1">上传文件</el-button>
                                <template #tip>
                                    <div class="el-upload__tip">
                                        上传图片或PDF文件，且不超过5M
                                    </div>
                                </template>`
                            </el-upload>
                            <el-dialog v-model="commonVisible.applyCertificate" title="预览图片" width="50%">
                                <img w-full :src="commonUrl.applyCertificate" alt="Preview Image" />
                            </el-dialog>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="火化证明" prop="deathCertificate">
                            <el-upload v-model:file-list="commonFile.deathCertificate" 
                                accept="image/*"
                                list-type="picture"
                                :action="gmapplyApi().upload"
                                :on-success="(response:any) =>{commonHandleSuccess(response, 'deathCertificate')}" 
                                :before-upload="commonBeforeUpload"
                                :on-preview="(uploadFile:any) => {commonHandlePreview(uploadFile, 'deathCertificate')}"
                                :on-remove="(uploadFile:any, uploadFiles:any) => {commonRemove(uploadFile, uploadFiles, 'deathCertificate')}"
                                :limit="1">
                                <el-button type="primary" :disabled="commonFile?.deathCertificate?.length >= 1">上传文件</el-button>
                                <template #tip>
                                    <div class="el-upload__tip">
                                        上传图片或PDF文件，且不超过5M
                                    </div>
                                </template>`
                            </el-upload>
                            <el-dialog v-model="commonVisible.deathCertificate" title="预览图片" width="50%">
                                <img w-full :src="commonUrl.deathCertificate" alt="Preview Image" />
                            </el-dialog>
                        </el-form-item>
                    </el-col>
                    
                    <!-- <el-col :span="12" class="mb20">
                        <el-form-item label="抄送人" prop="additionalHandler">
                            <el-select v-model="state.ruleForm.additionalHandler" multiple :disabled="state.disabled" placeholder="请选择抄送人" clearable>
                                <el-option
                                        v-for="dict in userData"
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
					<el-button type="primary" v-if="!state.disabled" @click="onSubmit" size="default">{{ state.dialog.submitTxt }}</el-button>
                    <el-button type="primary" v-if="state.disabled" @click="handleSubmit" size="default">提交审批</el-button>
				</span>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts" name="flowgmapplyDialog">
    import constConfig from '/@/utils/constConfig';
    import { gmapplyApi } from '/@/api/biz/flow/gmapply';
    import { UploadProps } from 'element-plus'
    import { getAge, getSex, checkID, validatePhone } from '/@/utils/angis';
    

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);
    const { proxy } = <any>getCurrentInstance();

    const props = defineProps({
        nodetypeDict: {
            type: Array<any>,
            default: () => [],
        },
        flowstatusDict: {
            type: Array<any>,
            default: () => [],
        },
        userData:{
            type: Array<any>,
            default: () => [],
        },
        whetherDict:{
            type: Array<any>,
            default: () => [],
        },
        dieReasonDict:{
            type: Array<any>,
            default: () => [],
        },
        shenzangTypeDict:{
            type: Array<any>,
            default: () => [],
        },
        regionDict:{
            type: Array<any>,
            default: () => [],
        }
    });

    // 定义变量内容
    const gmapplyDialogFormRef = ref();
    const state = reactive({
        ruleForm: {} as GmapplyType,
        dialog: {
            isShowDialog: false,
            type: '',
            title: '',
            submitTxt: '',
        },
        rules: {
            applyName:{ required: true, message: "申请人姓名不能为空", trigger: "blur" },
            applyIdcard:{ required: true, trigger: "blur", validator: checkID },
            applyPhone:{ required: true, trigger: "blur", validator: validatePhone },
            applyAddress:{ required: true, message: "申请人地址不能为空", trigger: "blur" },
            burialName:{ required: true, message: "入葬人姓名不能为空", trigger: "blur" },
            burialIdcard:{ required: true, trigger: "blur", validator: checkID },
            burialDieReason:{ required: true, message: "入葬人死亡原因不能为空", trigger: "blur" },
            regionId:{ required: true, message: "入葬人所属辖区不能为空", trigger: "blur" },
            burialRescue:{ required: true, message: "是否殡葬求助不能为空", trigger: "blur" },
            burialType:{ required: true, message: "申葬方式不能为空", trigger: "blur" },
            approvalForm:{ required: true, message: "审批表不能为空", trigger: "blur" },
            identificationPaper:{ required: true, message: "逝者身份证明不能为空", trigger: "blur" },
            householdCancellation:{ required: true, message: "户口注销证明不能为空", trigger: "blur" },
            applyCertificate:{ required: true, message: "申请人证件不能为空", trigger: "blur" },
            deathCertificate:{ required: true, message: "死亡殡葬证不能为空", trigger: "blur" },
        },
        disabled: false
    });

    // 打开弹窗
    const openDialog = (type: string, row: any) => {
        // if (id) {
        //     gmapplyApi().get(id).then((res: any) => {
        //         state.ruleForm = res.data;
        //     });
        // }
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.ruleForm = row;
        state.disabled = false;
        if (type === constConfig.dialogType.add) {
            state.dialog.title = '新增墓位申请';
            state.dialog.submitTxt = '保 存';
        } else if (type === constConfig.dialogType.edit) {
            state.dialog.title = '修改墓位申请';
            state.dialog.submitTxt = '修 改';
        } else {
            state.dialog.title = 'OA请假申请审批';
            state.disabled = true;
        }
        nextTick(() => {
            gmapplyDialogFormRef.value.clearValidate();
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
        gmapplyDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                if (state.dialog.type === constConfig.dialogType.add) {
                    state.ruleForm.burialAge = getAge(state.ruleForm.burialIdcard)
                    state.ruleForm.burialSex = getSex(state.ruleForm.burialIdcard)
                    state.ruleForm.identificationPaper = state.ruleForm.identificationPaper?.join('|')
                    state.ruleForm.householdCancellation = state.ruleForm.householdCancellation?.join('|')
                    state.ruleForm.burialSocialSecurity = state.ruleForm.burialSocialSecurity?.join('|')
                    state.ruleForm.burialResidencePermit = state.ruleForm.burialResidencePermit?.join('|')
                    gmapplyApi().save(state.ruleForm).then(() =>{
                        closeDialog();
                        emit('refresh');
                    })
                } else {
                    gmapplyApi().update(state.ruleForm).then(()=>{
                        closeDialog();
                        emit('refresh');
                    })
                }
            }
        })
    };
    const handleSubmit = () =>{
      gmapplyApi().submit({id: state.ruleForm.id, flowStatus: state.ruleForm.flowStatus}).then(response => {
        proxy.modal.msgSuccess("提交审批成功");
        closeDialog();
        emit('refresh');
      })
    }

    const commonBeforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
        if (rawFile.type.indexOf('image') == -1 && rawFile.type.indexOf('pdf') == -1) {
            ElMessage.error('请上传正确图片或者PDF!')
            return false
        } else if (rawFile.size / 1024 / 1024 > 5) {
            ElMessage.error('图片不能超过 5MB!')
            return false
        }
        return true
    }
    const commonFile:any = ref<any>({})
    const commonUrl:any = ref<any>({})
    const commonVisible:any = ref<any>({})
    const commonHandleSuccess = (response: any, type:string) => {
        if (type=='identificationPaper' || type=='householdCancellation' || type=='burialSocialSecurity' || type=='burialResidencePermit') {
            state.ruleForm[type] = state.ruleForm[type] || [];
            state.ruleForm[type].push(response.data);
        } else {
            state.ruleForm[type] = response.data;
        }
    }
    const commonRemove = (uploadFile:any, uploadFiles:any, type:string) => {
        if (type=='identificationPaper' || type=='householdCancellation' || type=='burialSocialSecurity' || type=='burialResidencePermit') {
            state.ruleForm[type] = state.ruleForm[type].filter(item => item !== uploadFile.response.data);
            console.log(state.ruleForm[type])
        } else {
            state.ruleForm[type] = ''
        }
    }
    const commonHandlePreview = (uploadFile:any, type:string) => {
        commonUrl.value[type] = uploadFile.url!
        commonVisible.value[type] = true
    }

    // 暴露变量
    defineExpose({
        openDialog,
    });
</script>
<style scoped>
.pic-uploader .pic {
  width: 178px;
  height: 178px;
  display: block;
}
.pic-uploader {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.pic-uploader:hover {
  border-color: var(--el-color-primary);
}

.el-icon.pic-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
.el-upload__tip {
    color: var(--el-text-color-regular);
    font-size: 12px;
    margin-top: 0px;
}
:deep(.el-divider__text) {
    background-color: var(--el-bg-color);
    color: var(--el-text-color-primary)
#303133
;
    font-size: 14px;
    font-weight: 500;
    padding: 0 20px;
    position: absolute;
    font-weight: 600;
}
</style>