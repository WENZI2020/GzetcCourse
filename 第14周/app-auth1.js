const Express = require('express');
const session = require('express-session');

const app = Express();
app.use(session({
	secret: '******',
	resave: false,
	saveUninitialized: true
}));
app.use(Express.json());
app.use(Express.urlencoded({
	extended: false
}));
app.post('/login/', (request, response) => {
	console.log(request.session, request.body);
	request.session.islogin = true;
	request.session.user = request.body
	response.send('+1');
});
app.post('/logout/', (request, response) => {
	console.log(request.session, request.body);
	request.session.destroy();
	response.send('-1');
})
app.get('/user/', (request, response) => {
	console.log(request.session, request.query);
	if (request.session.islogin) {
		response.send(request.session.user);
	} else {
		response.send('0');
	}
});
app.listen(8080);
