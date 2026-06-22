import request from '/@/utils/request';

export function waylineFileApi() {
    return {
        deleteWayline(data: object) {
            return request({
                url: '/drone/waylinefile/deleteWayline',
                method: 'post',
                data,
            });
        },
        upload(data: object) {
            return request({
                url: '/drone/waylinefile/upload',
                method: 'post',
                data,
            });
        },
        url(data: object) {
            return request({
                url: '/drone/waylinefile/url',
                method: 'post',
                data,
            });
        },
        duplicateNames(data: Object) {
            return request({
                url: '/drone/waylinefile/duplicateNames',
                method: 'get',
                params: data,
            });
        },
        uploadCallback(data: object) {
            return request({
                url: '/drone/waylinefile/uploadCallback',
                method: 'post',
                data,
            });
        },
        favorites(data: object) {
            return request({
                url: '/drone/waylinefile/favorites',
                method: 'post',
                data,
            });
        },
        unfavorites(data: object) {
            return request({
                url: '/drone/waylinefile/unfavorites',
                method: 'post',
                data,
            });
        },
        create(data: object) {
            return request({
                url: '/drone/waylinefile/create',
                method: 'post',
                data,
            });
        },
        getDronePayload(data: Object) {
            return request({
                url: '/drone/waylinefile/getDronePayload',
                method: 'get',
                params: data,
            });
        },
        page(data: Object) {
            return request({
                url: '/drone/waylinefile/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/waylinefile/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/waylinefile/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/waylinefile/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/waylinefile/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}