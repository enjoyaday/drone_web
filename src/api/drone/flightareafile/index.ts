import request from '/@/utils/request';

export function flightAreaFileApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/flightareafile/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/flightareafile/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/flightareafile/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/flightareafile/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/flightareafile/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}