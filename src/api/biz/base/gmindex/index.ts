import request from '/@/utils/request';

export function gmindexApi() {
    return {
        page(data: Object) {
            return request({
                url: '/biz/base/gmindex/page',
                method: 'get',
                params: data,
            });
        },
        getById(id: string) {
            return request({
                url: '/biz/base/gmindex/getById/' + id,
                method: 'get',
            });
        },
        tree() {
            return request({
                url: '/biz/base/gmindex/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/biz/base/gmindex/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/biz/base/gmindex/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/biz/base/gmindex/delete',
                method: 'post',
                data: { id: id },
            });
        },
        upload : import.meta.env.VITE_API_URL + "/biz/base/gmindex/upload",
        down: import.meta.env.VITE_API_URL + "/biz/base/gmindex/down?key="
    };
}
