const Express = require('express');
const jwt_decode = require('express-jwt');
const jwt_encode = require('jsonwebtoken');

const app = Express();
const secret = '******';
app.use(jwt_decode({
	secret,
	algorithms: ['HS256']
}).unless({
	path: ['/login', '/logout']
}));
app.use(Express.json());
app.use(Express.urlencoded({
	extended: false
}));
app.post('/login/', (request, response) => {
	console.log(request.body);
	response.send({
		token: jwt_encode.sign(request.body, secret, {
			expiresIn: '1d'
		})
	});
});
app.post('/logout/', (request, response) => {
	console.log(request.body);
	response.send({
		token: null
	});
});
app.get('/user/', (request, response) => {
	console.log(request.query, request.user);
	response.send(request.user);
});
app.use((error, req, res, next) => {
	console.log(error.message);
});
app.listen(8080);
