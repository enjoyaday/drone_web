import request from '/@/utils/request';

export function gmapplyApi() {
    return {
        page(data: Object) {
            return request({
                url: '/biz/flow/gmapply/page',
                method: 'get',
                params: data,
            });
        },
        pageAll(data: Object) {
            return request({
                url: '/biz/flow/gmapply/pageAll',
                method: 'get',
                params: data,
            });
        },
        tree() {
            return request({
                url: '/biz/flow/gmapply/tree',
                method: 'get',
            });
        },
        save(data: object) {
            return request({
                url: '/biz/flow/gmapply/save',
                method: 'post',
                data,
            });
        },
        update(data: object) {
            return request({
                url: '/biz/flow/gmapply/update',
                method: 'post',
                data,
            });
        },
        del(id: string) {
            return request({
                url: '/biz/flow/gmapply/delete',
                method: 'post',
                data: { id: id },
            });
        },
        export(data: Object) {
            return request({
                url: '/biz/flow/gmapply/export',
                method: 'post',
                params: data,
            });
        },
        exportDone() {
            return '/biz/flow/gmapply/exportDone';
        },
        get(id: string) {
            return request({
                url: '/biz/flow/gmapply/' + id,
                method: 'get',
            });
        },
        submit(data: object) {
            return request({
                url: '/biz/flow/gmapply/submit',
                method: 'post',
                data,
            });
        },
        handle(data: object) {
            return request({
                url: '/biz/flow/gmapply/handle',
                method: 'post',
                data,
            });
        },
        rejectLast(data: object) {
            return request({
                url: '/biz/flow/gmapply/rejectLast',
                method: 'post',
                data,
            });
        },
        taskBack(data: object) {
            return request({
                url: '/biz/flow/gmapply/taskBack',
                method: 'post',
                data,
            });
        },
        revoke(id: string) {
            return request({
                url: '/biz/flow/gmapply/revoke/' + id,
                method: 'get',
            });
        },
        taskBackByInsId(id: string) {
            return request({
                url: '/biz/flow/gmapply/taskBackByInsId/' + id,
                method: 'get',
            });
        },
        termination(data: object) {
            return request({
                url: '/biz/flow/gmapply/termination',
                method: 'post',
                data,
            });
        },
        comfirmUse(data: object) {
            return request({
                url: '/biz/flow/gmapply/comfirmUse',
                method: 'post',
                data,
            });
        },
        downImg(id: string) {
            return request({
                url: '/biz/flow/gmapply/downImg',
                method: 'get',
            });
        },
        upload : import.meta.env.VITE_API_URL + "/biz/flow/gmapply/upload",
        down: import.meta.env.VITE_API_URL + "/biz/flow/gmapply/down?key="
    };
}
