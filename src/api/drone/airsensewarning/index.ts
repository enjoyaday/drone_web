import request from '/@/utils/request';

export function airsenseWarningApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/airsensewarning/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/airsensewarning/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/airsensewarning/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/airsensewarning/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/airsensewarning/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}