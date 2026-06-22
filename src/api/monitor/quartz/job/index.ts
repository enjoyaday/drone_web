import request from '/@/utils/request';

export function jobApi() {
    return {
        page(data: Object) {
            return request({
                url: '/quartz/job/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/quartz/job/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/quartz/job/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/quartz/job/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/quartz/job/delete',
                method: 'post',
                data: { id: id },
            });
        },
        changeJobStatus(data: any) {
            return request({
                url: '/quartz/job/changeStatus',
                method: 'post',
                data,
            });
        },
        runJob(id: string) {
            return request({
                url: '/quartz/job/run',
                method: 'post',
                data: { id: id }
            });
        },
        getJob(id: string) {
            return request({
                url: '/quartz/job/' + id,
                method: 'get',
            });
        },
        exportUrl() {
            return '/quartz/job/export';
        },
    };
}


