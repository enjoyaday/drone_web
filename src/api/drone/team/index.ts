import request from '/@/utils/request';

export function teamApi() {
    return {
        /** 获取 Dock/机场设备列表 */
        dockList(data: Object) {
            return request({
                url: '/drone/device/page',
                method: 'get',
                params: data,
            });
        },
        /** 获取在线设备列表 */
        onlineDevices(data: Object) {
            return request({
                url: '/drone/device/devices',
                method: 'get',
                params: data,
            });
        },
        /** 获取团队成员 */
        members(data: Object) {
            return request({
                url: '/drone/team/members',
                method: 'get',
                params: data,
            });
        },
        /** 获取项目信息 */
        projectInfo() {
            return request({
                url: '/drone/team/project',
                method: 'get',
            });
        },
        /** 获取 Dock 直播流地址 */
        dockLiveStream(dockSn: string) {
            return request({
                url: '/drone/livestream/live',
                method: 'get',
                params: { sn: dockSn },
            });
        },
    };
}
