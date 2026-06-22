import request from '/@/utils/request';

export function userApi() {
    return {
        page(data:any) {
            return request({
                url: '/system/user/page',
                method: 'get',
                params:data
            })
        },
        listOption() {
            return request({
                url: '/system/user/listOption',
                method: 'get',
            })
        },
        save(data:any) {
            return request({
                url: '/system/user/save',
                method: 'post',
                data
            })
        },
        update(data:any) {
            return request({
                url: '/system/user/update',
                method: 'post',
                data
            })
        },
        del(id:string) {
            return request({
                url: '/system/user/delete',
                method: 'post',
                data: {id:id}
            })
        },
        resetUserPwd(id:string, password:string) {
            return request({
                url: '/system/user/resetPassword',
                method: 'post',
                data:{id,password}
            })
        },
        updatePassword(data:any) {
            return request({
                url: '/system/user/updatePassword',
                method: 'post',
                data
            })
        },
        getRoleListString(id:string) {
            return request({
                url: '/system/user/getRoleListString',
                method: 'get',
                params: {id}
            })
        },
        getPostListString(id:string) {
            return request({
                url: '/system/user/getPostListString',
                method: 'get',
                params: {id}
            })
        },
        getList(data:any) {
            return request({
                url: '/system/user/list',
                method: 'get',
                params: data
            })
        },
        upload : import.meta.env.VITE_API_URL + "/system/user/upload",
        down: import.meta.env.VITE_API_URL + "/system/user/down?key=",
    }
}


