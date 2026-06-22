import request from '/@/utils/request';

export function drcApi() {
    return {
        connect(data: object) {
            return request({
                url: '/drone/drc/connect',
                method: 'post',
                data,
            });
        },
        enter(data: object) {
            return request({
                url: '/drone/drc/enter',
                method: 'post',
                data,
            });
        },
        exit(data: object) {
            return request({
                url: '/drone/drc/exit',
                method: 'post',
                data,
            });
        },
    };
}