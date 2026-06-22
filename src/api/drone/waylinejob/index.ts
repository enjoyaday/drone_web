import request from '/@/utils/request';

export function waylineJobApi() {
    return {
        page(data: Object) {
            return request({
                url: '/drone/waylinejob/page',
                method: 'get',
                params: data,
            });
        },
        flightTasks(data: object) {
            return request({
                url: '/drone/waylinejob/flightTasks',
                method: 'post',
                data,
            });
        },
        publishCancelJob(data: object) {
            return request({
                url: '/drone/waylinejob/publishCancelJob',
                method: 'post',
                data,
            });
        },
        mediaHighest(data: object) {
            return request({
                url: '/drone/waylinejob/mediaHighest',
                method: 'post',
                data,
            });
        },
        updateJobStatus(data: object) {
            return request({
                url: '/drone/waylinejob/updateJobStatus',
                method: 'post',
                data,
            });
        },
        tree() {
            return request({
                url: '/drone/waylinejob/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/drone/waylinejob/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/drone/waylinejob/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/drone/waylinejob/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}