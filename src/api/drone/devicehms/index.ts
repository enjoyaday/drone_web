import request from '/@/utils/request';

export function deviceHmsApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/devicehms/page',
                method: 'get',
                params: data,
            });
        },
        updateReadHmsByDeviceSn(data: object) {
            return request({
                url: '/drone/devicehms/updateReadHmsByDeviceSn',
                method: 'post',
                data,
            });
        },
        getUnreadHmsByDeviceSn(data: Object) {
            return request({
                url: '/drone/devicehms/getUnreadHmsByDeviceSn',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/devicehms/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/devicehms/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/devicehms/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/devicehms/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}