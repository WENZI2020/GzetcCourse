// JavaScript(Node提供后端)。
const path = require('path');
const fs = require('fs');
const http = require("http");
const util = require('util');

// Node内置模块：路径Path
console.log(__dirname, __filename);
path.join('目录名', '文件名');
path.dirname('目录名');
path.basename('文件名');
path.extname('扩展名');

// Node内置模块：文件系统Fs
fs.writeFileSync('全路径', '内容', 'utf-8');
fs.readdirSync('全路径');
fs.readFileSync('全路径', 'utf-8');
fs.renameSync('旧文件', '新文件');

// Node内置模块：封装接口Http
http.createServer((request, response) => {
	response.setHeader("Content‐type", "text/html;charset=utf‐8");
	console.log(request.method);
	console.log(request.url);
	request.on('data', (urldata) => {
		console.log(urldata);
	});
	response.write('发送数据JSON|XML');
	response.end();
}).listen('8080', (error) => {
	console.log(error);
});
