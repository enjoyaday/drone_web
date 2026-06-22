import request from '/@/utils/request';

export function mapElementCoordinateApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/mapelementcoordinate/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/mapelementcoordinate/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/mapelementcoordinate/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/mapelementcoordinate/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/mapelementcoordinate/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}