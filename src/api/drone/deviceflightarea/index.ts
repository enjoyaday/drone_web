import request from '/@/utils/request';

export function deviceFlightAreaApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/deviceflightarea/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/deviceflightarea/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/deviceflightarea/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/deviceflightarea/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/deviceflightarea/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}