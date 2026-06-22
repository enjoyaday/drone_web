import request from '/@/utils/request';

export function gmnumberApi() {
    return {
        page(data: Object) {
            return request({
                url: '/biz/base/gmnumber/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/biz/base/gmnumber/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/biz/base/gmnumber/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/biz/base/gmnumber/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/biz/base/gmnumber/delete',
                method: 'post',
                data: { id: id },
            });
        },
        updateStatus(data: object) {
            return request({
                url: '/biz/base/gmnumber/updateStatus',
                method: 'post',
                data,
            });
        },
    };
}


