import request from '/@/utils/request';

export function joblogApi() {
    return {
        page(data: Object) {
            return request({
                url: '/quartz/joblog/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/quartz/joblog/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/quartz/joblog/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/quartz/joblog/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/quartz/joblog/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}


