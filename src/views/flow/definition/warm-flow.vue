<template>
    <div class="table-body-container layout-padding" ref="container">
		<div class="el-card is-hover-shadow" style="height: 100%;">
    <iframe ref="iframe" :src="iframeUrl" frameborder="0" width="100%" height="100%"></iframe>
    </div>
  </div>
</template>

<script setup lang="ts" name="WarmFlow">
import { Session } from '/@/utils/storage';

const { proxy } = <any>getCurrentInstance();
import { onMounted, onUnmounted } from 'vue';

const iframeUrl = ref(import.meta.env.VITE_API_URL + `/warm-flow-ui/index.html?id=${proxy.$route.query.id}&disabled=${proxy.$route.query.disabled}&Authorization=` + Session.get(Session.tokenName));

onMounted(() => {
  window.addEventListener("message", handleMessage);
});

onUnmounted(() => {
  window.removeEventListener("message", handleMessage);
});

const handleMessage = (event:any) => {
  switch (event.data.method) {
    case "close":
      close();
      break;
  }
};

/** 关闭按钮 */
function close() {
  const obj = { path: "/flow/definition" };
  proxy.$tab.closeOpenPage(obj);
}
</script>

<style scoped>
.container {
  width: 100%;
  height: calc(100vh - 84px);
}
</style>
