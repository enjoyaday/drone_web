import request from '/@/utils/request';

export function deviceLogsApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/devicelogs/page',
                method: 'get',
                params: data,
            });
        },
        getLogsBySn(data: Object) {
            return request({
                url: '/drone/devicelogs/getLogsBySn',
                method: 'get',
                params: data,
            });
        },
        uploadLogs(data: object) {
            return request({
                url: '/drone/devicelogs/uploadLogs',
                method: 'post',
                data,
            });
        },
        cancelUploadedLogs(data: object) {
            return request({
                url: '/drone/devicelogs/cancelUploadedLogs',
                method: 'post',
                data,
            });
        },
        deleteUploadedLogs(data: object) {
            return request({
                url: '/drone/devicelogs/deleteUploadedLogs',
                method: 'post',
                data,
            });
        },
        getFileUrl(data: Object) {
            return request({
                url: '/drone/devicelogs/getFileUrl',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/devicelogs/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/devicelogs/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/devicelogs/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/devicelogs/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}