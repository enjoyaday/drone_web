import request from '/@/utils/request';

export function storageApi() {
    return {
        uploadCallback(data: object) {
            return request({
                url: '/drone/storage/uploadCallback',
                method: 'post',
                data,
            });
        },
    };
}