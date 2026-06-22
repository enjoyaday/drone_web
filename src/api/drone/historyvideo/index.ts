import request from '/@/utils/request';

export function historyVideoApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/historyvideo/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/historyvideo/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/historyvideo/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/historyvideo/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/historyvideo/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}