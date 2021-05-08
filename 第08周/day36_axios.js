// axious AJAX请求和响应。
// 请求REQUEST 查询GET 添加POST 更新PUT 删除DELETE
$(() => {
	/* 	axios.interceptors.request.use((config) => {
			console.log(config);
		}, (error) => {
			console.log(error);
		});
		axios.interceptors.response.use((config) => {
			console.log(config);
		}, (error) => {
			console.log(error);
		}); */
	axios.all(['']);
	axios.create({
		baseURL: 'http://localhost:3000',
		timeout: 2000
	}).request({
		method: 'get',
		url: '/posts',
		params: {},
		data: {},
		headers: {}
	}).then((data) => {
		console.log(data.data);
	}).catch((error) => {
		console.log(error);
	}).finally(() => {
		console.log(null);
	});
	$('.btn-primary').on('click', () => {
		axios.get('http://localhost:3000/posts/1', {
			params: []
		}).then((data) => {
			console.log(data.data);
		}, (error) => {
			console.log(error);
		});
	});
	$('.btn-warning').on('click', () => {
		axios.post('http://localhost:3000/posts', {
			'title': '标题1',
			'author': '作者1'
		}).then((data) => {
			console.log(data.data);
		}, (error) => {
			console.log(error);
		});
	});
	$('.btn-success').on('click', () => {
		axios.put('http://localhost:3000/posts/1', {
			'title': '标题2',
			'author': '作者2'
		}).then((data) => {
			console.log(data.data);
		}, (error) => {
			console.log(error);
		});
	});
	$('.btn-danger').on('click', () => {
		axios.delete('http://localhost:3000/posts/1').then((data) => {
			console.log(data.data);
		}, (error) => {
			console.log(error);
		});
	});
});
