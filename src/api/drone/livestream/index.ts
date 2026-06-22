import request from '/@/utils/request';

export function liveApi() {
    return {
        capacity(data: Object) {
            return request({
                url: '/drone/live/capacity',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/drone/live/tree',
                method: 'get',
            });
        },
        start(data: object) {
            return request({
                url: '/drone/live/start',
                method: 'post',
                data,
            });
        },
        stop(data: object) {
            return request({
                url: '/drone/live/stop',
                method: 'post',
                data,
            });
        },
        liveSetQuality(id: string) {
            return request({
                url: '/drone/live/liveSetQuality',
                method: 'post',
                data: { id: id },
            });
        },
        switch(id: string) {
            return request({
                url: '/drone/live/switch',
                method: 'post',
                data: { id: id },
            });
        },
    };
}