<template>
	<div class="system-post-dialog-container">
		<el-dialog :title="state.dialog.title" v-model="state.dialog.isShowDialog" width="769px">
			<el-form ref="postDialogFormRef" :model="state.ruleForm" :rules="state.rules" size="default" label-width="90px">
				<el-row :gutter="35">
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="名称" prop="name">
							<el-input v-model="state.ruleForm.name" placeholder="请输入名称" clearable></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="编码" prop="code">
							<el-input v-model="state.ruleForm.code" placeholder="请输入编码" clearable></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="排序">
							<el-input v-model="state.ruleForm.sort" controls-position="right" placeholder="请输入排序" clearable></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item label="状态">
							<el-switch v-model="state.ruleForm.status" inline-prompt active-value="0" inactive-value="1" active-text="启" inactive-text="禁"></el-switch>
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

<script setup lang="ts" name="systemPostDialog">
import constConfig from '/@/utils/constConfig';
import { postApi } from '/@/api/system/post';

// 定义子组件向父组件传值/事件
const emit = defineEmits(['refresh']);

// 定义变量内容
const postDialogFormRef = ref();
const state = reactive({
	ruleForm: {} as PostType,
	dialog: {
		isShowDialog: false,
		type: '',
		title: '',
		submitTxt: '',
	},
	rules: {
		name: { required: true, message: "名称不能为空", trigger: "blur" },
		code: { required: true, message: "编码不能为空", trigger: "blur" },
	},
});

// 打开弹窗
const openDialog = (type: string, row: PostType) => {
	state.dialog.type = type;
	state.dialog.isShowDialog = true;
	state.ruleForm = row;
	if (type === constConfig.dialogType.add) {
		state.dialog.title = '新增岗位';
		state.dialog.submitTxt = '新 增';
	} else {
		state.dialog.title = '修改岗位';
		state.dialog.submitTxt = '修 改';
	}
	nextTick(() => {
		postDialogFormRef.value.clearValidate();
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
	postDialogFormRef.value.validate((valid: boolean) => {
		if (valid) {
			if (state.dialog.type === constConfig.dialogType.add) {
				postApi().save(state.ruleForm).then(() =>{
					closeDialog();
					emit('refresh');
				})
			} else {
				postApi().update(state.ruleForm).then(()=>{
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
