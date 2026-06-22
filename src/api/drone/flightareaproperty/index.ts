import request from '/@/utils/request';

export function flightAreaPropertyApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/flightareaproperty/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/flightareaproperty/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/flightareaproperty/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/flightareaproperty/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/flightareaproperty/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}