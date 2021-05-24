// Vuex 状态管理器，数据共享源，组件模板传值。
// store仓库 state状态 getters缓存函数 modules子仓库模块
// mutations同步函数 commit('');
// actions异步函数 dispatch('');
$(() => {
	new Vue({
		el: '#app',
		data: {
			id: 5,
			info: '',
			btn: ['primary', 'default', 'default']
		},
		methods: {
			add() {
				if (this.info.trim().length > 0) {
					this.$store.commit('setList', {
						id: this.id++,
						info: this.info,
						done: false
					});
				} else {
					this.$message.info('文本框内容不能为空');
				}
				this.info = '';
			},
			del(id) {
				this.$store.commit('unsetList', id);
			},
			edit(id) {
				this.$store.commit('editList', id);
			},
			dels() {
				this.$store.commit('unsetLists');
			},
			cut(kind) {
				this.btn = this.btn.map((v, i, arr) => {
					if (i === kind) {
						return v = 'primary';
					} else {
						return v = 'default';
					}
				});
				this.$store.commit('excutList', kind);
			}
		},
		mounted: function() {
			this.$store.dispatch('getList');
		},
		store: new Vuex.Store({
			state: {
				index: 0,
				list: []
			},
			getters: {
				undoneList(state) {
					return state.list.filter((v, i, arr) => {
						return v.done === false;
					}).length
				},
				excutList(state) {
					if (state.index === 0) {
						return state.list;
					} else if (state.index === 1) {
						return state.list.filter((v, i, arr) => {
							return v.done === false;
						})
					} else if (state.index === 2) {
						return state.list.filter((v, i, arr) => {
							return v.done === true;
						})
					}
				}
			},
			mutations: {
				initList(state, value) {
					state.list = value;
				},
				setList(state, value) {
					state.list = state.list.concat(value);
				},
				unsetList(state, id) {
					state.list = state.list.filter((v, i, arr) => {
						return v.id !== id;
					})
				},
				editList(state, id) {
					state.list = state.list.map((v, i, arr) => {
						if (v.id === id) {
							return {
								id: v.id,
								info: v.info,
								done: !v.done
							};
						} else {
							return v;
						}
					})
				},
				unsetLists(state) {
					state.list = state.list.filter((v, i, arr) => {
						return v.done === false;
					})
				},
				excutList(state, kind) {
					state.index = kind;
				}
			},
			actions: {
				getList({
					commit
				}) {
					axios.request({
						url: './json/list.json',
						params: {}
					}).then((data) => {
						commit('initList', data.data);
					});
				}
			},
			modules: {}
		})
	})
});
