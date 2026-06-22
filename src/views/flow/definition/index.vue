<template>
  <div class="table-body-container layout-padding">
		<el-card shadow="hover" class="layout-padding-auto">
      <div class="adv-orderdetail-search mb15">
        <el-input size="default" class="ml10 search-input"
          v-model="state.tableData.param.flowCode"
          placeholder="请输入流程编码"
          clearable
          @keyup.enter.native="handleQuery"
        />
        <el-input size="default" class="ml10 search-input"
          v-model="state.tableData.param.flowName"
          placeholder="请输入流程名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
        <el-input size="default" class="ml10 search-input"
          v-model="state.tableData.param.category"
          placeholder="请输入流程类别"
          clearable
          @keyup.enter.native="handleQuery"
        />
        <el-input size="default" class="ml10 search-input"
          v-model="state.tableData.param.version"
          placeholder="请输入流程版本"
          clearable
          @keyup.enter.native="handleQuery"
        />
        <el-button size="default" type="primary" @click="handleQuery" class="ml10">
          <el-icon>
						<ele-Search />
					</el-icon>搜索</el-button>
        <el-button size="default" @click="resetQuery" class="ml10">
          <el-icon>
						<ele-Refresh />
					</el-icon>重置</el-button>
          <el-button
        size="default"
          type="success"
          @click="handleAdd"
          v-auth="'flow:definition:add'"
          class="ml10"
        >
        <el-icon>
						<ele-FolderAdd />
					</el-icon>
        新增</el-button>
        <el-button
        class="ml10"
        size="default"
          type="primary"
          @click="handleImport"
          v-auth="'flow:definition:importDefinition'"
        >
        <el-icon>
						<ele-Plus />
					</el-icon>
        导入流程定义</el-button>
    </div>


    <el-table v-loading="state.tableData.loading" :data="state.tableData.data" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" fixed />
      <el-table-column label="序号" width="60" align="center">
        <template #default="scope">
          <span>{{(state.tableData.param.current - 1) * state.tableData.param.size + scope.$index + 1}}</span>
        </template>
      </el-table-column>
      <el-table-column label="流程编码" align="center" prop="flowCode" width="150" :show-overflow-tooltip="true"/>
      <el-table-column label="流程名称" align="center" prop="flowName" :show-overflow-tooltip="true"/>
      <el-table-column label="流程版本" align="center" prop="version" width="100" :show-overflow-tooltip="true">
        <template #default="scope">
          <el-tag>{{scope.row.version}}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="流程类别" align="center" prop="category" sortable="custom" :show-overflow-tooltip="true"/>
      <el-table-column label="是否发布" align="center" prop="isPublish" width="140" :show-overflow-tooltip="true">
        <template #default="scope">
          <dict-tag :options="is_publish" :value="scope.row.isPublish"/>
        </template>
      </el-table-column>
      <el-table-column label="激活状态" align="center" prop="activityStatus" width="140" sortable="custom" :show-overflow-tooltip="true">
        <template #default="scope">
          <dict-tag :options="activity_status" :value="scope.row.activityStatus"/>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" align="center" prop="createTime" width="160" :show-overflow-tooltip="true">
        <template #default="scope">
          <span>{{ parseTime(scope.row.createTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="200" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button
            type="text"
            size="small"
            @click="handleDesign(scope.row.id, scope.row.isPublish)"
            v-auth="'flow:definition:queryDesign'"
          >流程设计</el-button>
          <el-button
            type="text"
            size="small"
            v-if="scope.row.isPublish === 0"
            @click="handlePublish(scope.row)"
            v-auth="'flow:definition:publish'"
          >发布</el-button>
          <el-button
            type="text"
            size="small"
            v-if="scope.row.isPublish === 1"
            @click="handleUpPublish(scope.row)"
            v-auth="'flow:definition:unPublish'"
          >取消发布</el-button>
          <el-button
            size="small"
            type="text"
            v-if="scope.row.activityStatus === 0"
            @click="toActive(scope.row.id)"
          >激活</el-button>
          <el-button
            size="small"
            type="text"
            v-if="scope.row.activityStatus === 1"
            @click="toUnActive(scope.row.id)"
          >挂起</el-button>
          <el-button
            type="text"
            size="small"
            @click="handleCopyDef(scope.row)"
            v-auth="'flow:definition:unPublish'"
          >复制流程</el-button>
          <el-button
            type="text"
            size="small"
            v-if="scope.row.isPublish === 0"
            @click="handleUpdate(scope.row.id)"
            v-auth="'flow:definition:edit'"
          >修改</el-button>
          <el-button
            type="text"
            size="small"
            @click="handleExport(scope.row)"
            v-auth="'flow:definition:exportDefinition'"
          >导出流程</el-button>
          <el-button
            type="text"
            size="small"
            v-if="scope.row.isPublish === 0"
            @click="handleDelete(scope.row)"
            v-auth="'flow:definition:remove'"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
        v-show="state.tableData.total>0"
        :total="state.tableData.total"
        v-model:page="state.tableData.param.current"
        v-model:limit="state.tableData.param.size"
        @pagination="getList"
            />
            </el-card>
    <Dialog ref="dialog" :publish-dict="is_publish" @refresh="getList"></Dialog>

    <!-- 用户导入对话框 -->
    <el-dialog :title="upload.title" v-model="upload.open" width="400px" append-to-body>
      <el-upload
        ref="uploadRef"
        multiple
        :limit="20"
        accept=".json"
        :action="upload.url + '?updateSupport=' + upload.updateSupport"
        :disabled="upload.isUploading"
        :on-progress="handleFileUploadProgress"
        :on-success="handleFileSuccess"
        :auto-upload="false"
        drag
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        <template #tip>
          <div class="el-upload__tip text-center">
            <span>仅允许导入json格式文件。</span>
          </div>
        </template>
      </el-upload>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitFileForm">确 定</el-button>
        <el-button @click="upload.open = false">取 消</el-button>
      </div>
    </el-dialog>

    <el-dialog title="流程图" v-model="flowChart" width="80%" append-to-body>
      <img :src="imgUrl" width="100%" style="margin:0 auto"/>
    </el-dialog>
  </div>
</template>

<script setup lang="ts" name="Definition">
import {
  listDefinition,
  delDefinition,
  publish,
  unPublish,
  copyDef,
  chartDef, active, unActive,
  exportDefinition, uploadUrl
} from '/@/api/flow/definition'
import Dialog from "/@/views/flow/definition/dialog.vue";
import router from "/@/router";
import constConfig from '/@/utils/constConfig';
import { UploadFilled } from '@element-plus/icons-vue'
import { RowAlign } from 'element-plus';

const { proxy } = <any>getCurrentInstance();
const { is_publish, activity_status } = proxy.useDict('is_publish', 'activity_status');

const loading = ref(true);
const imgUrl = ref("");
const flowChart = ref(false);
const ids = ref<any>([]);
const single = ref(true);
const multiple = ref(true);

const state = reactive({
	tableData: {
		data: [],
		total: 0,
		loading: false,
		param: {
			flowCode: null,
      flowName: null,
      version: null,
      category: null,
			...constConfig.pageModel,
		},
	},
	formData: {
		username: '', // 账户名称
		nickName: '', // 用户昵称
		deptId: '', // 部门
		phone: '', // 手机号
		email: '', // 邮箱
		sex: '', // 性别
		status: '0', // 用户状态
		postIds: [],
        roleIds: []
	},
	...constConfig.dialogType
});


/*** 用户导入参数 */
const upload = reactive({
  // 是否显示弹出层（用户导入）
  open: false,
  // 弹出层标题（用户导入）
  title: "",
  // 是否禁用上传
  isUploading: false,
  // 是否更新已经存在的用户数据
  updateSupport: 0,
  // 上传的地址
  url: uploadUrl
});

/** 查询流程定义列表 */
function getList() {
  state.tableData.loading = true;
  loading.value = true;
  listDefinition(state.tableData.param).then(response => {
    state.tableData.data = response.data.records;
    state.tableData.total = response.data.total;
    state.tableData.loading = false;
  });
}

/** 搜索按钮操作 */
function handleQuery() {
  getList();
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryForm");
  handleQuery();
}
// 多选框选中数据
function handleSelectionChange(selection:any) {
  ids.value = selection.map((item: any) => item.id)
  single.value = selection.length!==1
  multiple.value = !selection.length
}
/** 新增按钮操作 */
function handleAdd() {
  proxy.$refs["dialog"].show();
}

/** 流程设计按钮操作 */
function handleDesign(id: string, isPublish: number) {
  const params:any = { disabled: isPublish === 1, pageNum: state.tableData.param.current, id };
  router.push({ path: "/flow/flow-design/index", query: params });
}

/** 发布按钮操作 */
function handlePublish(row: any) {
  proxy.modal.confirm('是否确认发布流程名称为"' + row.flowName + '"的数据项？').then(function() {
    return publish(row.id);
  }).then(() => {
    getList();
    proxy.modal.msgSuccess("发布成功");
  }).catch(() => {});
}

/** 取消发布按钮操作 */
function handleUpPublish(row: any) {
  proxy.modal.confirm('是否确认取消发布流程名称为"' + row.flowName + '"的数据项？').then(function() {
    return unPublish(row.id);
  }).then(() => {
    getList();
    proxy.modal.msgSuccess("取消成功");
  }).catch(() => {});
}

/** 修改按钮操作 */
function handleUpdate(id: any) {
  proxy.$refs["dialog"].show(id);
}

/** 删除按钮操作 */
function handleDelete(row: { id: any; }) {
  const aids = row.id || ids.value;
  proxy.modal.confirm('是否确认删除流程编号为"' + aids + '"的数据项？').then(function() {
    return delDefinition(aids);
  }).then(() => {
    getList();
    proxy.modal.msgSuccess("删除成功");
  }).catch(() => {});
}

/** 复制流程按钮操作 */
function handleCopyDef(row: any) {
  proxy.modal.confirm('是否确认复制流程名称为"' + row.flowName + '"的数据项？').then(function() {
    return copyDef(row.id);
  }).then(() => {
    getList();
    proxy.modal.msgSuccess("复制成功");
  }).catch(() => {});
}

/** 导入按钮操作 */
function handleImport() {
  upload.title = "用户导入";
  upload.open = true;
}

function handleExport(row: { id: string; flowCode: string; version: string; }) {
  // exportDefinition(row.id).then(res => {
  //   console.log(res)
  // })
  proxy.download(exportDefinition(row.id), {
    ...state.tableData.param
  }, row.flowCode + '_' + row.version + '.json')
}

// 文件上传中处理
function handleFileUploadProgress(event: any, file: any, fileList: any) {
  upload.isUploading = true;
}
// 文件上传成功处理
function handleFileSuccess(response: { msg: string; }, file: any, fileList: any) {
  upload.open = false;
  upload.isUploading = false;
  proxy.$refs["uploadRef"].clearFiles();
  proxy.$alert("<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" + response.msg + "</div>", "导入结果", { dangerouslyUseHTMLString: true });
  getList();
}
// 提交上传文件
function submitFileForm() {
  proxy.$refs["uploadRef"].submit();
}

function toActive(row: any) {
  proxy.modal.confirm('是否确认激活流程名称为"' + row.flowName + '"的数据项？').then(function() {
    return active(row.id);
  }).then(() => {
    getList();
    proxy.modal.msgSuccess("激活成功");
  }).catch(() => {});
};

function toUnActive(row: any) {
  proxy.modal.confirm('是否确认挂起流程名称为"' + row.flowName + '"的数据项？').then(function() {
    return unActive(row.id);
  }).then(() => {
    getList();
    proxy.modal.msgSuccess("挂起成功");
  }).catch(() => {});
};
onMounted(() => {
	getList();
});

</script>
<style scoped lang="scss">
.table-body-container {
	:deep(.el-card__body) {
		display: flex;
		flex-direction: column;
		flex: 1;
		overflow: auto;
		.el-table {
			flex: 1;
		}
	}
}
</style>
