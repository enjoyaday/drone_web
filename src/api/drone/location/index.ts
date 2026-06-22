import request from '/@/utils/request';

export function locationApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/location/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/location/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/location/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/location/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/location/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}