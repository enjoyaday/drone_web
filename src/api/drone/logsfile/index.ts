import request from '/@/utils/request';

export function logsFileApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/logsfile/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/logsfile/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/logsfile/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/logsfile/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/logsfile/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}