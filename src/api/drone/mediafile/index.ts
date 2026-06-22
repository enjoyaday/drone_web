import request from '/@/utils/request';

export function mediaFileApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/mediafile/page',
                method: 'get',
                params: data,
            });
        },
        url(data: Object) {
            return request({
                url: '/drone/mediafile/url',
                method: 'get',
                params: data,
            });
        },
        fastUpload(data: object) {
            return request({
                url: '/drone/mediafile/fastUpload',
                method: 'post',
                data,
            });
        },
        uploadCallback(data: object) {
            return request({
                url: '/drone/mediafile/uploadCallback',
                method: 'post',
                data,
            });
        },
        groupUploadCallback(data: object) {
            return request({
                url: '/drone/mediafile/groupUploadCallback',
                method: 'post',
                data,
            });
        },
        tree() {
            return request({
                url: '/drone/mediafile/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/mediafile/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/mediafile/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/mediafile/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}