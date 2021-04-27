$(() => {
	// 全局指令bind元素的v-bind属性=变量
	Vue.directive('binded', {
		bind: (el, binding) => {
			console.log(el, binding.value);
		}
	});
	// 全局指令inserted元素的v-inserted事件属性=函数
	Vue.directive('inserted', {
		inserted: (el) => {
			console.log(el);
		}
	});
	// 全局子组件Component的定义。
	// 父向子组件传递数据<el attr="value" />
	Vue.component('el-hello1', {
		props: ['attr'],
		template: '<div v-text="attr"></div>',
		data: () => {
			return {};
		},
		methods: {}
	});
	// 子向父组件传递数据(点击触发)<el @attr="a($event)" />
	Vue.component('el-hello2', {
		template: `<div v-on:click="$emit('attr','value')"></div>`,
		data: () => {
			return {};
		},
		methods: {}
	});
	// 兄弟间组件传递数据(点击触发)<el />
	var vue = new Vue();
	Vue.component('el-hello3', {
		template: `<div v-on:click="emit()"></div>`,
		data: () => {
			return {};
		},
		methods: {
			emit() {
				vue.$emit('attr', 'value');
				vue.$off('attr');
			}
		},
		mounted: function() {
			vue.$on('attr', (value) => {
				console.log(value);
			});
		}
	});
	// 全局过滤器(模板渲染：{{数据|过滤函数}})
	Vue.filter('filter', () => {
		return;
	});
	// VUE实例。 
	/* 元素,数据,DOM函数,数据函数,缓存函数,指令,组件,过滤器,
	生命周期钩子函数 */
	new Vue({
		el: "#app",
		data: {},
		methods: {},
		watch: {},
		computed: {},
		directives: {},
		components: {},
		filters: {},
		// 网页程序创建或前
		beforeCreate: function() {},
		created: function() {},
		// 网页程序挂载或前
		beforeMount: function() {},
		mounted: function() {},
		// 网页程序更新或前
		beforeUpdate: function() {},
		updated: function() {},
		// 网页程序销毁或前
		beforeDestroy: function() {},
		destroyed: function() {}
	});
});
