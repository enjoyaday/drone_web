<template>
    <div class="flow-gmapply-dialog-container">
        <el-dialog :title="state.dialog.title" :destroy-on-close="true" v-model="state.dialog.isShowDialog" width="769px">
            <el-form ref="gmapplyDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="130px">
                <el-row :gutter="35">
                    <el-divider content-position="left">申请人信息</el-divider>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="申请人姓名" prop="applyName">
                            {{ state.ruleForm.applyName }}
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="申请人身份证号" prop="applyIdcard">
                            {{ state.ruleForm.applyIdcard }}
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="申请人电话" prop="applyPhone">
                            {{ state.ruleForm.applyPhone }}
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="申请人地址" prop="applyAddress">
                            {{ state.ruleForm.applyAddress }}
                        </el-form-item>
                    </el-col>
                    <el-divider content-position="left">入葬人信息</el-divider>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人姓名" prop="burialName">
                            {{ state.ruleForm.burialName }}
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人身份证号" prop="burialIdcard">
                            {{ state.ruleForm.burialIdcard }}
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人性别" prop="burialSex">
                            {{ state.ruleForm.burialSex }}
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人年龄" prop="burialAge">
                            {{ state.ruleForm.burialAge }}
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人死亡原因" prop="burialDieReason">
                            {{ selectDictLabel(die_reason,state.ruleForm.burialDieReason) }}
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="入葬人所属辖区">
                            {{ selectDictLabel(regionDict,state.ruleForm.regionId) }}
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="是否殡葬求助" prop="burialRescue">
                            {{ selectDictLabel(whether,state.ruleForm.burialRescue) }}

                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="申葬方式" prop="burialType">
                            {{ selectDictLabel(shenzang_type,state.ruleForm.burialType) }}

                        </el-form-item>
                    </el-col>
                    <el-divider content-position="left">上传审批资料</el-divider>
                    <!-- <el-col :span="12" class="mb20">
                        <el-form-item label="审批表" prop="approvalForm">
                            {{ state.ruleForm.approvalForm }}
                        </el-form-item>
                    </el-col> -->
                    <el-col :span="12" class="mb20">
                        <el-form-item label="本人及及逝者户口簿" prop="identificationPaper">
                            <template v-for="(item, index) in state.identificationPaper"
                                :key="index">
                            <el-image
                                style="width: 100px; height: 100px"
                                :src="gmapplyApi().down + item"
                                :zoom-rate="1.2"
                                :max-scale="7"
                                :min-scale="0.2"
                                :lazy = "true"
                                :preview-src-list="[gmapplyApi().down + item]"
                                show-progress
                                :initial-index="4"
                                fit="cover"
                                />
                                </template>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="本人及及逝者身份证证件" prop="householdCancellation">
                            <template v-for="(item, index) in state.householdCancellation"
                                :key="index">
                            <el-image
                                style="width: 100px; height: 100px"
                                :src="gmapplyApi().down + item"
                                :zoom-rate="1.2"
                                :max-scale="7"
                                :min-scale="0.2"
                                :lazy = "true"
                                :preview-src-list="[gmapplyApi().down + item]"
                                show-progress
                                :initial-index="4"
                                fit="cover"
                            />
                            </template>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="逝者暂住证" prop="burialResidencePermit">
                            <template v-for="(item, index) in state.burialResidencePermit"
                                :key="index">
                            <el-image
                                style="width: 100px; height: 100px"
                                :src="gmapplyApi().down + item"
                                :zoom-rate="1.2"
                                :max-scale="7"
                                :min-scale="0.2"
                                :lazy = "true"
                                :preview-src-list="[gmapplyApi().down + item]"
                                show-progress
                                :initial-index="4"
                                fit="cover"
                            />
                            </template>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="逝者社保证明" prop="burialSocialSecurity">
                            <template v-for="(item, index) in state.burialSocialSecurity"
                                :key="index">
                            <el-image
                                style="width: 100px; height: 100px"
                                :src="gmapplyApi().down + item"
                                :zoom-rate="1.2"
                                :max-scale="7"
                                :min-scale="0.2"
                                :lazy = "true"
                                :preview-src-list="[gmapplyApi().down + item]"
                                show-progress
                                :initial-index="4"
                                fit="cover"
                            />
                            </template>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20">
                        <el-form-item label="死亡医学证明" prop="applyCertificate">
                            <el-image
                                style="width: 100px; height: 100px"
                                :src="gmapplyApi().down + state.ruleForm.applyCertificate"
                                :zoom-rate="1.2"
                                :max-scale="7"
                                :min-scale="0.2"
                                :lazy = "true"
                                :preview-src-list="[gmapplyApi().down + state.ruleForm.applyCertificate]"
                                show-progress
                                :initial-index="4"
                                fit="cover"
                            />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12" class="mb20" v-if="state.ruleForm.deathCertificate">
                        <el-form-item label="火化证明" prop="deathCertificate">
                            <el-image
                                style="width: 100px; height: 100px"
                                :src="gmapplyApi().down + state.ruleForm.deathCertificate"
                                :zoom-rate="1.2"
                                :max-scale="7"
                                :min-scale="0.2"
                                :lazy = "true"
                                :preview-src-list="[gmapplyApi().down + state.ruleForm.deathCertificate]"
                                show-progress
                                :initial-index="4"
                                fit="cover"
                            />
                        </el-form-item>
                    </el-col>

                </el-row>
                <el-form-item label="跳转节点" prop="newNodeCode" v-if="showAnyNode">
                    <el-select v-model="state.ruleForm.newNodeCode" placeholder="请选择跳转节点">
                        <el-option
                        v-for="dict in state.anyNode"
                        :key="dict.nodeCode"
                        :label="dict.nodeName"
                        :value="dict.nodeCode"
                        ></el-option>
                    </el-select>
                </el-form-item>
                <el-divider v-if="state.showApprovalFields"></el-divider>
                <el-form-item label="审批意见" prop="message" v-if="state.showApprovalFields">
                    <el-input v-model="state.ruleForm.message" type="textarea" placeholder="请输入审批意见" :autosize="{ minRows: 4, maxRows: 4 }" />
                </el-form-item>
            </el-form>
            <template #footer>
				<span class="dialog-footer" v-if="state.showApprovalFields">
					<el-button type="primary" @click="handleBtn('PASS')">审批通过</el-button>
                    <el-button @click="handleBtn('REJECT')">退回</el-button>
                    <el-button @click="rejectLast" v-if="!showAnyNode">驳回到上一个任务</el-button>
                    <!-- <el-button @click="taskBack" v-if="!showAnyNode">拿回</el-button> -->
				</span>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts" name="flowgmapplyDialogApprove">
    import { gmapplyApi } from '/@/api/biz/flow/gmapply';
    import { anyNodeList } from "/@/api/flow/execute";
    import { gmregionApi } from '/@/api/biz/base/region';

    // 定义子组件向父组件传值/事件
    const emit = defineEmits(['refresh']);
    const { proxy } = <any>getCurrentInstance();
    const { whether,die_reason,shenzang_type } = proxy.useDict('whether','die_reason','shenzang_type');
    const regionDict = ref([]);

    const props = defineProps({
        /* 业务id */
        value: {
        type: String,
        default: "",
        },

        /* 实例id */
        taskId: {
        type: String,
        default: "",
        },

        /* 是否可以标编辑 */
        disabled: {
        type: Boolean,
        default: false,
        },

        /* 是否显示任意任意跳转选择框 */
        showAnyNode: {
        type: Boolean,
        default: false,
        },

        /* 传递的infoVo数据 */
        infoVo: {
        type: Object,
        default: () => ({}),
        },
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
        identificationPaper:[] as string[],
        householdCancellation:[] as string[],
        burialResidencePermit:[] as string[],
        burialSocialSecurity:[] as string[],
        showApprovalFields: true,
        anyNode: [] as any,
   
        disabled: false
    });

    // 打开弹窗
    const openDialog = (id: string, type: string) => {
        state.ruleForm = {} as GmapplyType;
        state.identificationPaper = []
        state.householdCancellation = []
        state.burialResidencePermit = []
        state.burialSocialSecurity = []

        gmregionApi().dictRegion().then(res => {
            regionDict.value = res.data;
        });
        if (id) {
            gmapplyApi().get(id).then((res: any) => {
                state.ruleForm = res.data;
                state.identificationPaper = state.ruleForm.identificationPaper?.split('|');
                state.householdCancellation = state.ruleForm.householdCancellation?.split('|');
                state.burialResidencePermit = state.ruleForm.burialResidencePermit?.split('|');
                state.burialSocialSecurity = state.ruleForm.burialSocialSecurity?.split('|');
                if (props.showAnyNode) {
                anyNodeList(state.ruleForm.instanceId).then(response => {
                    if (response.data) {
                        state.anyNode = response.data;
                    }
                });
                }
            });
        }
        
        state.dialog.type = type;
        state.dialog.isShowDialog = true;
        state.disabled = false;
        if (type === '20') {
            state.dialog.title = '墓位申请跳转';
        } else if (type === '50') {
            state.dialog.title = '墓位申请详情';
            state.showApprovalFields = false;
        } else {
            state.dialog.title = '墓位申请审批';
            state.disabled = true;
        }
    };
    // 关闭弹窗
    const closeDialog = () => {
        state.dialog.isShowDialog = false;
    };
    // 取消
    const onCancel = () => {
        closeDialog();
    };
    const handleBtn = (skipType: string) => {
        gmapplyDialogFormRef.value.validate((valid: boolean) => {
            if (valid) {
                state.ruleForm.skipType = skipType;
                state.ruleForm.taskId = props.taskId;
                gmapplyApi().handle(state.ruleForm).then(response => {
                    proxy.modal.msgSuccess("办理成功");
                    emit('refresh');
                    closeDialog();
                });
            }
        });
    }
    const rejectLast = () => {
      gmapplyDialogFormRef.value.validate((valid: boolean) => {
        if (valid) {
            state.ruleForm.taskId = props.taskId;
          gmapplyApi().rejectLast(state.ruleForm).then(response => {
            proxy.modal.msgSuccess("驳回到上一个任务成功");
            emit('refresh');
            closeDialog();
          });
        }
      });
    }
    const taskBack = () => {
      gmapplyDialogFormRef.value.validate((valid: boolean) => {
        if (valid) {
            state.ruleForm.taskId = props.taskId;
          gmapplyApi().taskBack(state.ruleForm).then(response => {
            proxy.modal.msgSuccess("拿回到最近办理的任务");
            emit('refresh');
            closeDialog();
          });
        }
      });
    }

    // 暴露变量
    defineExpose({
        openDialog,
    });
</script>
<style scoped>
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
