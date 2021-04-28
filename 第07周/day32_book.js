$(() => {
	new Vue({
		el: '#app',
		data: {
			id: '',
			name: '',
			flag: false,
			books: [{
				id: 1,
				name: '三国演义',
				date: 2525609975000
			}, {
				id: 2,
				name: '水浒传',
				date: 2525609975000
			}, {
				id: 3,
				name: '红楼梦',
				date: 2525609975000
			}, {
				id: 4,
				name: '西游记',
				date: 2525609975000
			}]
		},
		methods: {
			add() {
				if (this.flag) {
					this.books = this.books.map((v, i, arr) => {
						if (v.id == this.id) {
							return {
								id: v.id,
								name: this.name,
								date: (new Date()).getTime()
							};
						} else {
							return v;
						}
					});
					this.flag = false;
				} else {
					this.books = this.books.concat({
						id: this.id,
						name: this.name,
						date: (new Date()).getTime()
					});
				}
				this.id = '';
				this.name = '';
			},
			edit(id) {
				var book = this.books.find((v, i, arr) => {
					return v.id == id;
				});
				this.id = book.id;
				this.name = book.name;
				this.flag = true;
			},
			del(id) {
				this.books = this.books.filter((v, i, arr) => {
					return v.id != id;
				});
			}
		},
		filters: {
			dtFormat: (date) => {
				date = new Date(date);
				var arr = [
					date.getFullYear() + '-',
					date.getMonth() + 1 + '-',
					date.getDate() + ' ',
					date.getHours() + ':',
					date.getMinutes() + ':',
					date.getSeconds() + ' '
				];
				var add0 = (a) => {
					return a.length < 3 ? '0' + a : a;
				}
				var res = arr.reduce((sum, v, i, arr) => {
					return sum + add0(v);
				}, '');
				return res.trim();

			}
		},
		watch: {},
		computed: {
			total: function() {
				return this.books.length;
			}
		}
	});
});
