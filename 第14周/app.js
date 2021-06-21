const Express = require('express');
/* const Express = require('body-parser'); */
const qs = require('querystring');
const cors = require('cors');
const user = require('./router/user.js');

const app = Express();
app.get('/jsonp', (req, res) => {
	res.send(`${req.query.callback}(${'1'})`);
});
app.use(cors());
app.use(Express.json());
app.use(Express.urlencoded({
	extended: false
}));
app.use((request, response, next) => {
	let body = '';
	request.on('data', (chunk) => {
		body += chunk;
	});
	request.on('end', () => {
		request.body = qs.parse(body);
	});
	next();
});
app.get('/:id', (request, response, next) => {
	next();
}, (request, response) => {
	console.log(request.params, request.query);
	response.send(JSON.parse(JSON.stringify({
		'key': 'value'
	})));
});
app.post('/:id', (request, response, next) => {
	next();
}, (request, response) => {
	console.log(request.params, request.body);
	response.send('1');
});
app.use('/', user);
app.use('/', Express.static('json'));
app.listen(8080);
