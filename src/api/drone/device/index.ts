import request from '/@/utils/request';

export function deviceApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/device/page',
                method: 'get',
                params: data,
            });
        },
        devices(data: Object) {
            return request({
                url: '/drone/device/devices',
                method: 'get',
                params: data,
            });
        },
        binding(data: object) {
            return request({
                url: '/drone/device/binding',
                method: 'post',
                data,
            });
        },
        unbinding(data: object) {
            return request({
                url: '/drone/device/unbinding',
                method: 'post',
                data,
            });
        },
        getBySn(data: Object) {
            return request({
                url: '/drone/device/getBySn',
                method: 'get',
                params: data,
            });
        },
        bound(data: Object) {
            return request({
                url: '/drone/device/bound',
                method: 'get',
                params: data,
            });
        },
        ota(data: object) {
            return request({
                url: '/drone/device/ota',
                method: 'post',
                data,
            });
        },
        property(data: object) {
            return request({
                url: '/drone/device/property',
                method: 'post',
                data,
            });
        },
        tree() {
            return request({
                url: '/drone/device/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/device/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/device/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/device/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}