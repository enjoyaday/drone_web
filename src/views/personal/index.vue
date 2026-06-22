<template>
	<div class="personal layout-pd">
		<el-row>
			<!-- 个人信息 -->
			<el-col :xs="24" :sm="16">
				<el-card shadow="hover" header="个人信息">
					<div class="personal-user">
						<div class="personal-user-left">
							<el-upload class="h100 personal-user-left-upload" :action="userApi().upload" :on-success="handleAvatarSuccess" multiple :limit="1">
								<img :src="state.personalForm.avatarUrl ? userApi().down + state.personalForm.avatarUrl : defaultImg" />
							</el-upload>
						</div>
						<div class="personal-user-right">
							<el-row>
								<el-col :span="24" class="personal-title mb18">{{ currentTime + '，' + userInfos.username }} </el-col>
								<el-col :span="24">
									<el-row>
										<el-col :xs="24" :sm="8" class="personal-item mb6">
											<div class="personal-item-label">昵称：</div>
											<div class="personal-item-value">{{ state.personalForm.nickName || '无' }}</div>
										</el-col>
										<el-col :xs="24" :sm="16" class="personal-item mb6">
											<div class="personal-item-label">身份：</div>
											<div class="personal-item-value">{{ userInfos.roleName || '无' }}</div>
										</el-col>
									</el-row>
								</el-col>
								<el-col :span="24">
									<el-row>
										<el-col :xs="24" :sm="8" class="personal-item mb6">
											<div class="personal-item-label">登录IP：</div>
											<div class="personal-item-value">{{ userInfos.ip || '无' }}</div>
										</el-col>
										<el-col :xs="24" :sm="16" class="personal-item mb6">
											<div class="personal-item-label">登录时间：</div>
											<div class="personal-item-value">{{ userInfos.lastLoginTime || '无' }}</div>
										</el-col>
									</el-row>
								</el-col>
							</el-row>
						</div>
					</div>
				</el-card>
			</el-col>

			<!-- 消息通知 -->
			<el-col :xs="24" :sm="8" class="pl15 personal-info">
				<el-card shadow="hover">
					<template #header>
						<span>消息通知</span>
						<span class="personal-info-more">更多</span>
					</template>
					<div class="personal-info-box">
						<ul class="personal-info-ul">
							<!-- <li v-for="(v, k) in state.newsInfoList" :key="k" class="personal-info-li">
								<a :href="v.link" target="_block" class="personal-info-li-title">{{ v.title }}</a>
							</li> -->
						</ul>
					</div>
				</el-card>
			</el-col>

			<!-- 更新信息 -->
			<el-col :span="24">
				<el-card shadow="hover" class="mt15 personal-edit" header="更新信息">
					<div class="personal-edit-title">基本信息</div>
					<el-form ref="userFormRef" :model="state.personalForm" size="default" label-width="40px" class="mt35 mb35">
						<el-row :gutter="35">
							<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
								<el-form-item label="昵称">
									<el-input v-model="state.personalForm.nickName" placeholder="请输入昵称" clearable></el-input>
								</el-form-item>
							</el-col>
							<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
								<el-form-item label="邮箱">
									<el-input v-model="state.personalForm.email" placeholder="请输入邮箱" clearable></el-input>
								</el-form-item>
							</el-col>
							<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
								<el-form-item label="手机">
									<el-input v-model="state.personalForm.phone" placeholder="请输入手机" clearable></el-input>
								</el-form-item>
							</el-col>
							<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
								<el-form-item label="性别">
									<el-select v-model="state.personalForm.sex" placeholder="请选择性别" clearable class="w100">
										<el-option label="男" value="1"></el-option>
										<el-option label="女" value="2"></el-option>
									</el-select>
								</el-form-item>
							</el-col>
							<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
								<el-form-item>
									<el-button type="primary" @click="onSubmit">
										<el-icon>
											<ele-Position />
										</el-icon>
										更新个人信息
									</el-button>
								</el-form-item>
							</el-col>
						</el-row>
					</el-form>
					<div class="personal-edit-title mb15">账号安全</div>
					<div class="personal-edit-safe-box">
						<div class="personal-edit-safe-item">
							<div class="personal-edit-safe-item-left">
								<div class="personal-edit-safe-item-left-label">账户密码</div>
								<div class="personal-edit-safe-item-left-value">当前密码强度：强</div>
							</div>
							<div class="personal-edit-safe-item-right">
								<el-form ref="pwsFormRef" :model="state.pswForm" :rules="state.rules" size="default" label-width="80px" class="mt35 mb35">
									<el-row :gutter="35">
										<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
											<el-form-item label="旧密码" prop="currentPass">
												<el-input v-model="state.pswForm.currentPass" type="password" show-password placeholder="请输入旧密码" clearable></el-input>
											</el-form-item>
										</el-col>
										<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
											<el-form-item label="新密码" prop="newPass">
												<el-input v-model="state.pswForm.newPass" type="password" show-password placeholder="请输入新密码" clearable></el-input>
											</el-form-item>
										</el-col>
										<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
											<el-form-item label="确认密码" prop="confPass">
												<el-input v-model="state.pswForm.confPass" type="password" show-password placeholder="请输入确认密码" clearable></el-input>
											</el-form-item>
										</el-col>
										<el-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" class="mb20">
											<el-button text type="primary" @click="onSubmitPsw">立即修改</el-button>
										</el-col>
									</el-row>
								</el-form>
							</div>
						</div>
					</div>
				</el-card>
			</el-col>
		</el-row>
	</div>
</template>

<script setup lang="ts" name="personal">
import { reactive, computed } from 'vue';
import { formatAxis } from '/@/utils/formatTime';
import { useUserInfo } from '/@/stores/userInfo';
import defaultImg from '/@/assets/user.png';
import { userApi } from '/@/api/system/user';
import { UploadProps } from 'element-plus';
import { sm2 } from 'sm-crypto-v2';
import { CURRENT_CONFIG } from '/@/utils/Constant';
import { useLoginApi } from "/@/api/login/index";
import { Session } from '/@/utils/storage';

const stores = useUserInfo();
const { userInfos } = storeToRefs(stores);
const userFormRef = ref();
const pwsFormRef = ref();

const validatePass = (rule: any, value: any, callback: any) => {
	if (value.length < 6) {
		callback(new Error('请输入6位数或以上的密码'));
	} else {
		if (/^.*(?=.{6,})(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*? ]).*$/.test(value)) {
			callback();
		} else {
			callback(new Error('密码必须包含数字、字母、特殊字符，字母必须有大小写!'));
		}
	}
};
const validatePass2 = (rule: any, value: any, callback: any) => {
	if (value === '') {
		callback(new Error('请输入确认密码'));
	} else if (value !== state.pswForm.newPass) {
		callback(new Error('两次输入密码不一致!'));
	} else {
		callback();
	}
};

// 定义变量内容
const state = reactive({
	newsInfoList: [] as any,
	personalForm: {
		id: '',
		nickName: '',
		email: '',
		avatarUrl: '',
		phone: '',
		sex: '',
	},
	pswForm: {
		userId: '',
		currentPass: '',
		newPass: '',
		confPass: '',
	},
	rules: {
		currentPass: { required: true, message: '标签不能为空', trigger: 'blur' },
		newPass: { required: true, validator: validatePass, trigger: 'blur' },
		confPass: { required: true, validator: validatePass2, trigger: 'blur' },
	},
});


const handleAvatarSuccess: UploadProps['onSuccess'] = (response) => {
	state.personalForm.avatarUrl = response.data;
};

onMounted(() => {
	state.personalForm.id = userInfos.value.id;
	state.personalForm.nickName = userInfos.value.nickName;
	state.personalForm.email = userInfos.value.email;
	state.personalForm.avatarUrl = userInfos.value.avatarUrl;
	state.personalForm.phone = userInfos.value.phone;
	state.personalForm.sex = userInfos.value.sex;
	state.pswForm.userId = userInfos.value.id;
});

// 当前时间提示语
const currentTime = computed(() => {
	return formatAxis(new Date());
});
const onSubmit = () => {
	userFormRef.value.validate((valid: boolean) => {
		if (valid) {
			userApi()
				.update(state.personalForm)
				.then(() => {
					ElMessage.success('个人信息更新成功');
					userInfos.value.nickName = state.personalForm.nickName;
					userInfos.value.avatarUrl = state.personalForm.avatarUrl;
					Session.set('userInfo', userInfos.value)
					useUserInfo().setUserInfos(null);
				});
		}
	});
};
const onSubmitPsw = () => {
	pwsFormRef.value.validate((valid: boolean) => {
		if (valid) {
			state.pswForm.currentPass = sm2.doEncrypt(state.pswForm.currentPass, CURRENT_CONFIG.PUBLICKEY, 1);
			state.pswForm.newPass = sm2.doEncrypt(state.pswForm.newPass, CURRENT_CONFIG.PUBLICKEY, 1);
			state.pswForm.confPass = sm2.doEncrypt(state.pswForm.confPass, CURRENT_CONFIG.PUBLICKEY, 1);
			userApi()
				.updatePassword(state.pswForm)
				.then(() => {
					ElMessageBox.alert('密码修改成功！重新登陆', '提示', {}).then(() => {
						useLoginApi().signOut().then(() => {
							Session.clear(); // 清除浏览器全部临时缓存
							window.location.href = '/'; // 去登录页
						});
					
				});
				});
		}
	});
};
const imgError = (e: any) => {
	console.error('图片加载失败，使用默认头像');
	e.target.src = defaultImg;
	e.target.onerror=null;
};
</script>

<style scoped lang="scss">
@import '../../theme/mixins/index.scss';
.personal {
	.personal-user {
		height: 130px;
		display: flex;
		align-items: center;
		.personal-user-left {
			width: 130px;
			height: 130px;
			border-radius: 3px;
			:deep(.el-upload) {
				height: 100%;
			}
			.personal-user-left-upload {
				img {
					width: 100%;
					height: 100%;
					border-radius: 3px;
				}
				&:hover {
					img {
						animation: logoAnimation 0.3s ease-in-out;
					}
				}
			}
		}
		.personal-user-right {
			flex: 1;
			padding: 0 15px;
			.personal-title {
				font-size: 18px;
				@include text-ellipsis(1);
			}
			.personal-item {
				display: flex;
				align-items: center;
				font-size: 13px;
				.personal-item-label {
					color: var(--el-text-color-secondary);
					@include text-ellipsis(1);
				}
				.personal-item-value {
					@include text-ellipsis(1);
				}
			}
		}
	}
	.personal-info {
		.personal-info-more {
			float: right;
			color: var(--el-text-color-secondary);
			font-size: 13px;
			&:hover {
				color: var(--el-color-primary);
				cursor: pointer;
			}
		}
		.personal-info-box {
			height: 130px;
			overflow: hidden;
			.personal-info-ul {
				list-style: none;
				.personal-info-li {
					font-size: 13px;
					padding-bottom: 10px;
					.personal-info-li-title {
						display: inline-block;
						@include text-ellipsis(1);
						color: var(--el-text-color-secondary);
						text-decoration: none;
					}
					& a:hover {
						color: var(--el-color-primary);
						cursor: pointer;
					}
				}
			}
		}
	}
	.personal-recommend-row {
		.personal-recommend-col {
			.personal-recommend {
				position: relative;
				height: 100px;
				border-radius: 3px;
				overflow: hidden;
				cursor: pointer;
				&:hover {
					i {
						right: 0px !important;
						bottom: 0px !important;
						transition: all ease 0.3s;
					}
				}
				i {
					position: absolute;
					right: -10px;
					bottom: -10px;
					font-size: 70px;
					transform: rotate(-30deg);
					transition: all ease 0.3s;
				}
				.personal-recommend-auto {
					padding: 15px;
					position: absolute;
					left: 0;
					top: 5%;
					color: var(--next-color-white);
					.personal-recommend-msg {
						font-size: 12px;
						margin-top: 10px;
					}
				}
			}
		}
	}
	.personal-edit {
		.personal-edit-title {
			position: relative;
			padding-left: 10px;
			color: var(--el-text-color-regular);
			&::after {
				content: '';
				width: 2px;
				height: 10px;
				position: absolute;
				left: 0;
				top: 50%;
				transform: translateY(-50%);
				background: var(--el-color-primary);
			}
		}
		.personal-edit-safe-box {
			border-bottom: 1px solid var(--el-border-color-light, #ebeef5);
			padding: 15px 0;
			.personal-edit-safe-item {
				width: 100%;
				display: flex;
				align-items: center;
				justify-content: space-between;
				.personal-edit-safe-item-left {
					flex: 1;
					overflow: hidden;
					.personal-edit-safe-item-left-label {
						color: var(--el-text-color-regular);
						margin-bottom: 5px;
					}
					.personal-edit-safe-item-left-value {
						color: var(--el-text-color-secondary);
						@include text-ellipsis(1);
						margin-right: 15px;
					}
				}
			}
			&:last-of-type {
				padding-bottom: 0;
				border-bottom: none;
			}
		}
	}
}
</style>
