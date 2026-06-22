import request from '/@/utils/request';

export function dockApi() {
    return {
        createJob(data: object) {
            return request({
                url: '/drone/dock/createJob',
                method: 'post',
                data,
            });
        },
        flyToPoint(data: object) {
            return request({
                url: '/drone/dock/flyToPoint',
                method: 'post',
                data,
            });
        },
        flyToPointStop(data: object) {
            return request({
                url: '/drone/dock/flyToPointStop',
                method: 'post',
                data,
            });
        },
        takeoffToPoint(data: object) {
            return request({
                url: '/drone/dock/takeoffToPoint',
                method: 'post',
                data,
            });
        },
        seizeFlightAuthority(data: object) {
            return request({
                url: '/drone/dock/seizeFlightAuthority',
                method: 'post',
                data,
            });
        },
        seizePayloadAuthority(data: object) {
            return request({
                url: '/drone/dock/seizePayloadAuthority',
                method: 'post',
                data,
            });
        },
        payloadCommands(data: object) {
            return request({
                url: '/drone/dock/payloadCommands',
                method: 'post',
                data,
            });
        },
    };
}