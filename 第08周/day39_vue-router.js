// vue-router 路由管理器，组件模板跳转。
// <router-link to="{name:'',params:{id:''}} | {path:'/',query:{id:''}}"></router-link> <router-view/>
// $router.go(0); $router.push({name:'',params:{id:''}} | {path:'/',query:{id:''}});
/* var router = new VueRouter({
	routes: [{
		path: '/',
		redirect: '/index'
	}, {
		name: 'index',
		path: '/index/:id',
		component: {
			props: ['id'],
			template: `<h1>{{id}}</h1>`
		},
		props: (route) => ({
			id: route.params.id
		}),
		children: []
	}]
}); */
$(() => {
	const Users = {
		data: () => ({
			userList: [{
				id: 1,
				email: '1@1.c',
				name: 'zs',
				tel: '131',
				pwd: '***'
			}, {
				id: 2,
				email: '2@1.c',
				name: 'ls',
				tel: '181',
				pwd: '***'
			}, {
				id: 3,
				email: '3@1.c',
				name: 'wang',
				tel: '171',
				pwd: '***'
			}, {
				id: 4,
				email: '4@1.c',
				name: 'jack',
				tel: '151',
				pwd: '***'
			}]
		}),
		methods: {},
		template: `<div>
<h3>用户管理</h3>
<table>
	<thead>
		<tr>
			<th>编号</th>
			<th>邮箱</th>
			<th>用户名</th>
			<th>手机号</th>
			<th>密码</th>
			<th>操作</th>
		</tr>
	</thead>
	<tbody>
		<tr :key="v.id" v-for="v,i in userList" v-cloak>
			<td>{{v.id}}</td>
			<td>{{v.email}}</td>
			<td>{{v.name}}</td>
			<td>{{v.tel}}</td>
			<td>{{v.pwd}}</td>
			<td><a href="javascript:;" @click="$router.push({name:'userinfo',params:{id:v.id}})">详情</a></td>
		</tr>
	</tbody>
</table></div>`
	};
	const Rights = {
		template: `<div>
		<h3>权限管理</h3></div>`
	};
	const Goods = {
		template: `<div>
		<h3>商品管理</h3></div>`
	};
	const Orders = {
		template: `<div>
		<h3>订单管理</h3></div>`
	};
	const Settings = {
		template: `<div>
		<h3>系统设置</h3></div>`
	};
	const Userinfo = {
		props: ['id'],
		template: `<div>
		<h3>用户详情</h3>
		<p v-cloak>编号：{{id}}</p>
		<button @click="$router.go(-1)">返回上一页</button></div>`
	};
	new Vue({
		el: "#app",
		data: {},
		methods: {},
		router: new VueRouter({
			routes: [{
				path: '/',
				redirect: '/users'
			}, {
				name: 'users',
				path: '/users',
				component: Users
			}, {
				name: 'rights',
				path: '/rights',
				component: Rights
			}, {
				name: 'goods',
				path: '/goods',
				component: Goods
			}, {
				name: 'orders',
				path: '/orders',
				component: Orders
			}, {
				name: 'settings',
				path: '/settings',
				component: Settings
			}, {
				name: 'userinfo',
				path: '/userinfo/:id',
				props: true,
				component: Userinfo
			}]
		})
	});
});
