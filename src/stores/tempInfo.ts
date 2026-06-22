import { defineStore } from 'pinia';

export const tempInfo = defineStore('tempInfo', {
	state: (): TempInfosState => ({
		data: {
		},
	}),
	actions: {
		async setData(data:object) {
			this.data = data
		},
	},
});
