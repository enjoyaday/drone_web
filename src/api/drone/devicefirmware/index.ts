import request from '/@/utils/request';

export function deviceFirmwareApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/devicefirmware/page',
                method: 'get',
                params: data,
            });
        },
        palatestge(data: Object) {
            return request({
                url: '/drone/devicefirmware/latest',
                method: 'get',
                params: data,
            });
        },
        upload(data: object) {
            return request({
                url: '/drone/devicefirmware/upload',
                method: 'post',
                data,
            });
        },
        changeFirmwareStatus(data: object) {
            return request({
                url: '/drone/devicefirmware/changeFirmwareStatus',
                method: 'post',
                data,
            });
        },
        tree() {
            return request({
                url: '/drone/devicefirmware/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/devicefirmware/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/devicefirmware/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/devicefirmware/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}