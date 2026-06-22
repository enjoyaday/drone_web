import request from '/@/utils/request';


export function logApi() {
    return {
        page(data:any) {
            return request({
                url: '/system/log/page',
                method: 'get',
                params:data
            })
        }
    }
}