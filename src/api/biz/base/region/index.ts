import request from '/@/utils/request';

export function gmregionApi() {
    return {
        page(data: Object) {
            return request({
                url: '/biz/base/gmregion/page',
                method: 'get',
                params: data,
            });
        },
        dictRegion() {
            return request({
                url: '/biz/base/gmregion/getByPid',
                method: 'get',
            });
        },
        tree() {
            return request({
                url: '/biz/base/gmregion/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/biz/base/gmregion/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/biz/base/gmregion/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/biz/base/gmregion/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}
