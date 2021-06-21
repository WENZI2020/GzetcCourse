const Mysql = require('mysql');
const db = Mysql.createPool({
	host: '127.0.0.1',
	user: 'root',
	password: 'root',
	database: 'workload'
});
db.query('select * from user', (error, data) => {
	if (error) {
		console.log(error.message);
	} else if (data) {
		console.log(data);
	}
})
db.query('insert into user(username,password) values(?,?)', ['name', '123'], (error, data) => {
	if (error) {
		console.log(error.message);
	} else if (data) {
		console.log(data.affectedRows);
	}
})
