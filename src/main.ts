import { createApp } from 'vue';
import pinia from '/@/stores/index';
import App from './App.vue';
import router from './router';
import { directive } from '/@/directive/index';
import { i18n } from '/@/i18n/index';
import other from '/@/utils/other';

import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import '/@/theme/index.scss';
import '/@/theme/index.css';
import { getUpFileUrl, handleTree, selectDictLabel, previewFile, parseTime,addDateRange } from '/@/utils/angis';
import { dictApi } from '/@/api/system/dict';
import pagination from '/@/components/pagination/index.vue';
import DictTag from '/@/components/DictTag/index.vue';
import TxtLink from '/@/components/TxtLink/index.vue';
import modal from '/@/utils/modal';
import { download } from '/@/utils/request'
import elementIcons from '/@/components/SvgIcon/svgicon.js'
import * as Cesium from '/@/Cesium'
import '/@/Cesium/Widgets/widgets.css'
import '/@/theme/map.scss'


const app = createApp(App);

window.Cesium = Cesium
directive(app);
other.elSvg(app);
app.component('pagination', pagination);
app.component('DictTag', DictTag);
app.component('TxtLink', TxtLink);

app.use(elementIcons);
app.use(pinia).use(router).use(ElementPlus, { i18n: i18n.global.t }).use(i18n);
app.mount('#app');

app.config.globalProperties.previewFile = previewFile;
app.config.globalProperties.getUpFileUrl = getUpFileUrl;
app.config.globalProperties.handleTree = handleTree;
app.config.globalProperties.useDict = dictApi().useDict;
app.config.globalProperties.selectDictLabel = selectDictLabel;
app.config.globalProperties.parseTime = parseTime;
app.config.globalProperties.modal = modal;
app.config.globalProperties.download = download
app.config.globalProperties.addDateRange = addDateRange

// 强制隐藏全局原生滚动条（兼容 el-scrollbar 自定义滚动条）
const style = document.createElement('style');
style.textContent = `::-webkit-scrollbar{width:0!important;height:0!important}*{scrollbar-width:none!important;-ms-overflow-style:none!important}`;
document.head.appendChild(style);

