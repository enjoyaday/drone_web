import request from '/@/utils/request';

export function postApi() {
    return {
        getAll() {
            return request({
                url: '/system/post/all',
                method: 'get'
            })
        },
        page(data:any) {
            return request({
                url: '/system/post/page',
                method: 'get',
                params:data
            })
        },
        save(data:any) {
            return request({
                url: '/system/post/save',
                method: 'post',
                data
            })
        },
        update(data:any) {
            return request({
                url: '/system/post/update',
                method: 'post',
                data
            })
        },
        del(id:string) {
            return request({
                url: '/system/post/delete',
                method: 'post',
                data: {id:id}
            })
        }
    }
}