import request from '/@/utils/request';

export function mapGroupApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/mapgroup/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/mapgroup/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/mapgroup/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/mapgroup/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/mapgroup/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}