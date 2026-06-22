import request from '/@/utils/request';

export function devicePayloadApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/devicepayload/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/devicepayload/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/devicepayload/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/devicepayload/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/devicepayload/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}