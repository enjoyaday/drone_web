/**
 * 通用js方法封装处理
 */
import { renderAsync } from "docx-preview";
import request from '/@/utils/request';

const baseURL:string|undefined|boolean = import.meta.env.VITE_API_URL


export function getUpFileUrl(url:string){
    if(!url){
        return url
    }
    if (/^http|^blob/i.test(url)) {
        return url
    }
    let reg = new RegExp('^/*' + baseURL + "/*");
    return baseURL+"/upload/"+url.replace(reg,'')
}



/**
 * 构造树型结构数据
 * @param {*} data 数据源
 * @param {*} id id字段 默认 'id'
 * @param {*} parentId 父节点字段 默认 'parentId'
 * @param {*} children 孩子节点字段 默认 'children'
 * @param {*} rootId 根Id 默认 0
 */
export function handleTree(data:[], id:string, parentId:string, children:string, rootId:number) {
    id = id || 'id'
    parentId = parentId || 'parentId'
    children = children || 'children'
    rootId = rootId || 0
    //对源数据深度克隆
    const cloneData = JSON.parse(JSON.stringify(data))
    //循环所有项
    const treeData =  cloneData.filter((father:any) => {
        let branchArr = cloneData.filter((child:any) => {
            //返回每一项的子级数组
            return father[id] === child[parentId]
        });
        branchArr.length > 0 ? father.children = branchArr : '';
        //返回第一层
        return father[parentId] === rootId;
    });
    return treeData != '' ? treeData : data;
}


// 回显数据字典
export function selectDictLabel(data:any[], value:string):string {
    let actions:string[]=[]
    data.map((item) => {
        if (item.value == value) {
            actions.push(item.label);
            return false;
        }
        if (item.children) {
            actions.push(selectDictLabel(item.children, value))
        }
    })
    return actions.join('');
}

export function previewFile(url:string, fileEl:any) {
        request({
            url: url,
            method: 'get',
            responseType: 'blob'
        }).then(res => {
            renderAsync(res, fileEl, null, {
                className: "docx", //默认和文档样式类的类名/前缀
                inWrapper: true, //启用围绕文档内容呈现包装器
                ignoreWidth: false, //禁用页面的渲染宽度
                ignoreHeight: false, //禁用页面的渲染高度
                ignoreFonts: false, //禁用字体渲染
                breakPages: true, //在分页符上启用分页
                ignoreLastRenderedPageBreak: true, //在lastRenderedPageBreak元素上禁用分页
                experimental: false, //启用实验功能（制表符停止计算）
                trimXmlDeclaration: true, //如果为true，则在解析之前将从xml文档中删除xml声明
                useBase64URL: false, //如果为true，图像、字体等将转换为base 64 URL，否则使用URL.createObjectURL
                useMathMLPolyfill: false, //包括用于铬、边等的MathML多填充。
                showChanges: false, //启用文档更改的实验渲染（插入/删除）
                debug: false, //启用额外的日志记录
            })
        })
}

// 验证是否为blob格式
export function blobValidate(data:any) {
    return data.type !== 'application/json'
}

/**
* 参数处理
* @param {*} params  参数
*/
export function tansParams(params:any) {
    let result = ''
    for (const propName of Object.keys(params)) {
      const value = params[propName];
      var part = encodeURIComponent(propName) + "=";
      if (value !== null && value !== "" && typeof (value) !== "undefined") {
        if (typeof value === 'object') {
          for (const key of Object.keys(value)) {
            if (value[key] !== null && value[key] !== "" && typeof (value[key]) !== 'undefined') {
              let params = propName + '[' + key + ']';
              var subPart = encodeURIComponent(params) + "=";
              result += subPart + encodeURIComponent(value[key]) + "&";
            }
          }
        } else {
          result += part + encodeURIComponent(value) + "&";
        }
      }
    }
    return result
  }

// 日期格式化
export function parseTime(time:any, pattern:string) {
    if (arguments.length === 0 || !time) {
      return null
    }
    const format = pattern || '{y}-{m}-{d} {h}:{i}:{s}'
    let date
    if (typeof time === 'object') {
      date = time
    } else {
      if ((typeof time === 'string') && (/^[0-9]+$/.test(time))) {
        time = parseInt(time)
      } else if (typeof time === 'string') {
        time = time.replace(new RegExp(/-/gm), '/').replace('T', ' ').replace(new RegExp(/\.[\d]{3}/gm), '');
      }
      if ((typeof time === 'number') && (time.toString().length === 10)) {
        time = time * 1000
      }
      date = new Date(time)
    }
    const formatObj = {
      y: date.getFullYear(),
      m: date.getMonth() + 1,
      d: date.getDate(),
      h: date.getHours(),
      i: date.getMinutes(),
      s: date.getSeconds(),
      a: date.getDay()
    }
    const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
      let value = formatObj[key]
      // Note: getDay() returns 0 on Sunday
      if (key === 'a') { return ['日', '一', '二', '三', '四', '五', '六'][value] }
      if (result.length > 0 && value < 10) {
        value = '0' + value
      }
      return value || 0
    })
    return time_str
  }
export function addDateRange(params:any, dateRange:any, propName:string) {
  let search = params
  search.params = typeof (search.params) === 'object' && search.params !== null && !Array.isArray(search.params) ? search.params : {}
  dateRange = Array.isArray(dateRange) ? dateRange : []
  if (typeof (propName) === 'undefined') {
    search.params['beginTime'] = dateRange[0]
    search.params['endTime'] = dateRange[1]
  } else {
    search.params['begin' + propName] = dateRange[0]
    search.params['end' + propName] = dateRange[1]
  }
  return search
}

export const getBirth = (no = '', slipt = '-', isDate = false, isRreverse = false) => {
  if (!no) return no
  const toStr = no.toString()
  const yearStr = toStr.substring(6, 10)
  const dateStr = `${toStr.substring(10, 12)}${slipt}${toStr.substring(12, 14)}`
  const reulst = isDate ? dateStr : `${yearStr}${slipt}${dateStr}`
  return isRreverse ? reulst.split(slipt).reverse().join(slipt) : reulst
}

export const getAge = (no = '') => {
  if (!no) return no
  const toStr = no.toString()
  const birth = new Date(getBirth(toStr))
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  if (
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() == birth.getMonth() && today.getDate() < birth.getDate())
  ) {
    age--
  }
  return age
}


export const getSex = (no = '') => {
  if (!no) return no
  const toStr = no.toString()
  if (toStr.length < 17) return no
  return Number(toStr.substring(16, 17)) % 2 ? '男' : '女'
}

const checkCode = function (val:any) {
    const p = /^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/;
    const factor = [ 7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2 ];
    const parity = [ 1, 0, 'X', 9, 8, 7, 6, 5, 4, 3, 2 ];
    const code = val.substring(17);
    if(p.test(val)) {
        let sum = 0;
        for(let i=0;i<17;i++) {
            sum += val[i]*factor[i];
        }
        if(parity[sum % 11] == code.toUpperCase()) {
            return true;
        }
    }
    return false;
}
const checkDate = function (val:string) {
    const pattern = /^(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)$/;
    if(pattern.test(val)) {
        const year = val.substring(0, 4);
        const month = val.substring(4, 6);
        const date = val.substring(6, 8);
        const date2 = new Date(year+"-"+month+"-"+date);
        if(date2 && date2.getMonth() == (parseInt(month) - 1)) {
            return true;
        }
    }
    return false;
}
const checkProv = function (val:string) {
    const pattern = /^[1-9][0-9]/;
    const provs:any = {11:"北京",12:"天津",13:"河北",14:"山西",15:"内蒙古",21:"辽宁",22:"吉林",23:"黑龙江 ",31:"上海",32:"江苏",33:"浙江",34:"安徽",35:"福建",36:"江西",37:"山东",41:"河南",42:"湖北 ",43:"湖南",44:"广东",45:"广西",46:"海南",50:"重庆",51:"四川",52:"贵州",53:"云南",54:"西藏 ",61:"陕西",62:"甘肃",63:"青海",64:"宁夏",65:"新疆",71:"台湾",81:"香港",82:"澳门"};
    if(pattern.test(val)) {
        if(provs[val]) {
            return true;
        }
    }
    return false;
}


export const checkID = function (rule, val:string, callback:any) {
  if(val==''||val==undefined||val==null){
    return callback();
  }
    if(checkCode(val)) {
        const date = val.substring(6,14);
        if(checkDate(date)) {
            if(checkProv(val.substring(0,2))) {
                return true;
            }
        }
    }
    return callback(new Error("身份证号码不正确"));
}

export function validatePhone(rule, value:string,callback:any) {
 const reg =/^[1][3-9][0-9]{9}$/;
 if(value==''||value==undefined||value==null){
  callback();
 }else {
  if ((!reg.test(value)) && value != '') {
    callback(new Error('请输入正确的电话号码'));
  } else {
    callback();
  }
 }
}

export function formatDuration(seconds:number) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor(((seconds % 86400) % 3600) / 60);
  const secs = seconds % 60;

  let result = '';
  if (days > 0) result += `${days}天 `;
  if (hours > 0) result += `${hours}小时 `;
  if (minutes > 0) result += `${minutes}分 `;
  if (secs > 0) result += `${secs}秒`;

  return result.trim();
}

