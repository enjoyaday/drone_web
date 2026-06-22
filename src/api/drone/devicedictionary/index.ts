import request from '/@/utils/request';

export function deviceDictionaryApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/devicedictionary/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/devicedictionary/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/devicedictionary/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/devicedictionary/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/devicedictionary/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}