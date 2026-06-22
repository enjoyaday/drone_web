import axios, { AxiosInstance } from 'axios';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';
import { Session } from '/@/utils/storage';
import qs from 'qs';
import { tansParams, blobValidate } from '/@/utils/angis';
import { saveAs } from 'file-saver';
import UUID from 'uuid-js'
import md5 from 'js-md5'

let downloadLoadingInstance: any;
// 配置新建一个 axios 实例
const service: AxiosInstance = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	timeout: 50000,
	headers: { 'Content-Type': 'application/json;charset=utf-8' },
	paramsSerializer: {
		serialize(params) {
			return qs.stringify(params, { allowDots: true });
		},
	},
});

// 添加请求拦截器
service.interceptors.request.use(
	(config) => {
		console.log(config)
		// 在发送请求之前做些什么 token
		if (Session.get(Session.tokenName)) {
			config.headers!['drone-auth'] = `${Session.get(Session.tokenName)}`;
		}
		createSign(config);
		return config;
	},
	(error) => {
		// 对请求错误做些什么
		return Promise.reject(error);
	}
);

// 添加响应拦截器
service.interceptors.response.use(
	(response) => {
		// 对响应数据做点什么
		const res = response.data;
		if (res.code && res.code !== 1) {
			// `token` 过期或者账号已在别处登录
			if (res.code === 401 || res.code === 4001 || res.code === 2000) {
				ElMessageBox.alert('你已被登出，请重新登录', '提示', {}).then(() => {
					Session.clear(); // 清除浏览器全部临时缓存
					window.location.href = '/'; // 去登录页
				});
			}
			return response.data;
		} else if (!res.code && response.status != 200) {
			ElMessageBox.alert(res.msg, '提示', {});
			throw new Error(res.msg);
		} else if (!res.code && response.status == 200) {
			return response;
		} else {
			return response.data;
		}
	},
	(error) => {
		console.log(error);
		// 对响应错误做点什么
		if (error.message.indexOf('timeout') != -1) {
			ElMessage.error('网络超时');
		} else if (error.message == 'Network Error') {
			ElMessage.error('网络连接错误');
		} else {
			if (error.response?.data) ElMessage.error(error.response.statusText);
			else ElMessage.error('接口路径找不到');
		}
		return Promise.reject(error);
	}
);

export function download(url: string, params: object, filename: string, config: object) {
	downloadLoadingInstance = ElLoading.service({ text: '正在下载数据，请稍候', spinner: 'el-icon-loading', background: 'rgba(0, 0, 0, 0.7)' });
	return service
		.post(url, params, {
			transformRequest: [
				(params) => {
					return tansParams(params);
				},
			],
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			responseType: 'blob',
			...config,
		})
		.then(async (data) => {
			if (!filename) {
				filename = decodeURIComponent(data.headers["content-disposition"].split("=")[1])
				filename = filename.replace(/"/g, '')
			}
			const isBlob = blobValidate(data);
			if (isBlob) {
				const blob = new Blob([data.data]);
				saveAs(blob, filename);
			} else {
				const resText = await data.text();
				const rspObj = JSON.parse(resText);
				const errMsg = rspObj.msg;
				ElMessage.error(errMsg);
			}
			downloadLoadingInstance.close();
		})
		.catch((r) => {
			ElMessage.error('下载文件出现错误，请联系管理员！');
			downloadLoadingInstance.close();
		});
}

// 导出 axios 实例
export default service;

const createSign = (config:any) => {
    const timestamp = new Date().getTime()
    const nonce = UUID.create().toString()
	const appKey:string = 'utj%$$485IKH83'
	const key:string = '7cf351ee5f000623893e81e42037ca4f'
	let reqdata:any[] = []

	if (config.params && Object.keys(config.params).length>0) {
		reqdata =handleParams(config.params)
	} else if (config.data) {
		reqdata =handleParams(config.data)
	}
    let params:any = [].concat(handleUrl(config.url), reqdata)
    // 去重复项
    params = ['appKey=' + appKey, 'timestamp=' + timestamp, 'nonce=' + nonce, ...new Set(params)]
    // 根据首字母排序
    params = params.sort((a:string, b:string) => {
        return (a + '').localeCompare(b + '')
    })
    // 拼装成字符串
    params = params.join('').replace(/\[|\]|\=|\s/g, '') + key
    // console.log(params)
    // md5加密
	console.log(params)
    let sign = md5(params).toUpperCase()
    // 将参数放入contentType
    config.headers = {
        ...config.headers,
        appKey,
        timestamp,
        nonce,
        sign
    }
    return config
}

// 解析Url后面的参数
function handleUrl(url:string) {
    let index = url.indexOf('?')
    if(index !== -1){
        let str = url.substring(index + 1)
        return str.split('&').filter(item => {
            return item.split('=')[1]
        })
    }else{
        return []
    }
}

// 解析params对象
function handleParams(params:any) {
    if(Object.keys(params).length !== 0){
        let res = []
        for (const key in params) {
            if (params[key]) {
				console.log(params[key])
				if (Array.isArray(params[key]) && params[key][0]?.constructor === Object) {
					res.push(key + '=' + toCustomStringFormat(params[key]))
				} else {
					res.push(key + '=' + params[key])
				}
            }
        }
        return res
    }else{
        return []
    }
}
function toCustomStringFormat(arr:any[]) {
  if (!Array.isArray(arr)) return '[]';

  const items = arr.map(obj => {
    // 遍历对象的每个键值对，拼接成 key=value
    const pairs = Object.entries(obj)
      .map(([key, value]) => {
        // 如果值是字符串，这里选择不加引号以匹配你的示例格式
        // 如果值包含特殊字符，可能需要额外处理，但根据你的示例直接拼接
        return `${key}=${value}`;
      })
      .join(', '); // 用逗号和空格连接
    
    return `{${pairs}}`;
  });

  return `[${items.join(', ')}]`;
}
// 解析data对象
// function handleData(config:any){
//     const data = config.data
//     const contentType = config.headers['Content-Type']
//     let res = []
//     if(config.method !== 'get'){
//         if(contentType === 'application/x-www-form-urlencoded'){
//             res = data.split('&').filter(item => {
//                 return item.split('=')[1]
//             })
//         }
//         if(contentType === 'application/json'){
//             res.push('params=' + JSON.stringify(data))
//         }
//     }
//     return res
// }
