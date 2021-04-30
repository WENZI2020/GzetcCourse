// ES6Promise：嵌套的异步回调函数优化
Promise.all([promiseObj1, promiseObj2, ...]);
Promise.race([promiseObj1, promiseObj2, ...]);
new Promise((resolve, reject) => {
	resolve(data);
	reject(data);
}).then((success) => {
	console.log(success);
}).catch((error) => {
	console.log(error);
}).finally(() => {
	console.log(null);
});
// Node内置模块：ES6Promise的Util
const fs = require('fs');
const util = require('util');
util.promisify(fs.readFile)('全路径', 'utf-8').then((success) => {
	console.log(success);
}).catch((error) => {
	console.log(error);
}).finally(() => {
	console.log(null);
});
util.promisify(fs.writeFile)('全路径', '内容', 'utf-8').then((scuess) => {
	console.log(success);
}).catch((error) => {
	console.log(error);
}).finally(() => {
	console.log(null);
});
(func = async () => {
	var success1 = await util.promisify(fs.readFile)('全路径', 'utf-8');
	var success2 = await util.promisify(fs.writeFile)('全路径', '内容', 'utf-8');
	console.log(success1);
	console.log(success2);
})();
