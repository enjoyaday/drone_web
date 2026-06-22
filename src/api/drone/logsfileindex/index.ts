import request from '/@/utils/request';

export function logsFileIndexApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/logsfileindex/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/logsfileindex/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/logsfileindex/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/logsfileindex/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/logsfileindex/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}