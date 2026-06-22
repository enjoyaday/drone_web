import request from '/@/utils/request';

export function firmwareModelApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/firmwaremodel/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/firmwaremodel/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/firmwaremodel/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/firmwaremodel/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/firmwaremodel/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}