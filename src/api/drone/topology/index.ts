import request from '/@/utils/request';

export function topologyApi() {
    return {
        topologies(data: Object) {
            return request({
                url: '/drone/topology/topologies',
                method: 'get',
                params: data,
            });
        },
    };
}