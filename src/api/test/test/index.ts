import request from '/@/utils/request';

export function testApi() {
    return {
        page(data: any) {
            return request({
                url: '/test/test/page',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/test/test/tree',
                method: 'get',
            });
        },
        save(data: any) {
            return request({
                url: '/test/test/save',
                method: 'post',
                data,
            });
        },
        update(data: any) {
            return request({
                url: '/test/test/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/test/test/delete',
                method: 'post',
                data: { id: id },
            });
        },
    };
}


