$(() => {
	var CartTitle = {
		props: ['name'],
		template: `
					<div class="title" v-cloak>购物车：{{name}}的票</div>`
	};
	var CartItem = {
		props: ['list'],
		template: `
					<div><div class="item" v-for="v,i in list" :key="v.id">
					    <div class="name" v-text="v.name"></div>
						<div class="price" v-text="v.price"></div>
					    <div class="change">
					        <a href="#" @click.prevent="$emit('num',[v.id,$event.target.nextElementSibling.value-1])">－</a>
					        <input type="number" @input="$emit('num',[v.id,$event.target.value])" class="num" :value="v.num" />
					        <a href="#" @click.prevent="$emit('num',[v.id,Number($event.target.previousElementSibling.value)+1])">＋</a>
					    </div>
					    <div class="del" @click="$emit('del',v.id)">×</div>
					</div></div>`
	};
	var CartTotal = {
		props: ['list'],
		template: `
					<div class="total">
					    <span v-cloak>总计: {{total}}</span>
					    <button>结 算</button>
					</div>`,
		computed: {
			total() {
				return this.list.reduce((sum, v, i, arr) => {
					return sum + v.price * v.num;
				}, 0);
			}
		}
	};
	Vue.component('MyCart', {
		template: `
					<div class="container">
					    <cart-title :name="name"></cart-title>
					    <cart-item :list="list" @del="del($event)" @num="num($event)"></cart-item>
					    <cart-total :list="list"></cart-total>
					</div>`,
		components: {
			CartTitle,
			CartItem,
			CartTotal
		},
		data: () => {
			return {
				name: '李四',
				list: [{
					id: 1,
					name: '动车',
					price: 1000,
					num: 1,
				}, {
					id: 2,
					name: '自行车',
					price: 1000,
					num: 1,
				}, {
					id: 3,
					name: '火车',
					price: 1000,
					num: 1,
				}, {
					id: 4,
					name: '快车',
					price: 1000,
					num: 1,
				}, {
					id: 5,
					name: '轿车',
					price: 1000,
					num: 2,
				}]
			};
		},
		methods: {
			del(id) {
				this.list = this.list.filter((v, i, arr) => {
					return v.id != id;
				});
			},
			num(idNum) {
				this.list = this.list.map((v, i, arr) => {
					if (v.id == idNum[0]) {
						return {
							id: v.id,
							name: v.name,
							price: v.price,
							num: idNum[1],
						};
					} else {
						return v;
					}
				});
			}
		}
	});
	new Vue({
		el: '#app',
		data: {},
		methods: {}
	});
});
