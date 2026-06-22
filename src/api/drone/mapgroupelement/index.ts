import request from '/@/utils/request';

export function mapGroupElementApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/mapgroupelement/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/mapgroupelement/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/mapgroupelement/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/mapgroupelement/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/mapgroupelement/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}