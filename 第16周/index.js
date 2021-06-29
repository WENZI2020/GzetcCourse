$(function() {
	for (var i = 1; i <= $('ul>li').size(); i++) {
		let target = $('<div id="app' + i + '"></div>')
		$('ul>li').eq(i - 1).append(target);
		$('html,body').on('mouseout', function(){
			$('ul>li>div').hide();
		});
		$('ul>li').eq(i - 1).on('mouseover', function(){
			target.show();
		});
	}
	
	let log = React.createElement('div', { style: { color: '#ff0000' } }, '打开控制台查看')
	let ele01 = React.createElement('div', {
		id: 'box',
		title: '哈哈'
	}, '我是内容')
	ReactDOM.render(ele01, document.getElementById('app1'))
	let p02 = React.createElement('p', null, '我是一个p标签')
	let ele02 = React.createElement('div', {
		className: 'haha'
	}, p02)
	ReactDOM.render(ele02, document.getElementById('app2'))
	let li103 = React.createElement('li', null, '苹果')
	let li203 = React.createElement('li', null, '香蕉')
	let li303 = React.createElement('li', null, '橘子')
	let ul03 = React.createElement('ul', {
		id: 'list'
	}, li103, li203, li303)
	ReactDOM.render(ul03, document.getElementById('app3'))
	let ele04 = (
	<div>
	<h1>Hello world</h1>
	<ul id="list">
	<li>苹果</li>
	<li>香蕉</li>
	<li>橘子</li>
	</ul>
	</div>)
	ReactDOM.render(ele04, document.getElementById('app4'))
	let fn05 = function(){
		return '你好啊'
	}
	let user = {
		name: 'ZS',
		age: 18
	} 
	let ele05 = (
	<div>
	<h1>Hello world</h1>
	<p>{user.name}------{user.age}</p>
	<p>{[1,2,2,3].join('-')}</p>
	<p>{user.age>18?'成年人':'未成年'}</p>
	<p>{fn05()}</p>{/*  */}
	</div>)
	ReactDOM.render(ele05, document.getElementById('app5'))
	let fn06 = function(){
		return (
		<div>
		<h1 className="你好啊" title={[1,2,3].join('-')}>哈哈哈</h1>
		<input type="checkbox" />
		</div>)
	}
	ReactDOM.render(fn06(), document.getElementById('app6'))
	let tick = function(){
		let ele07 = (
		<div>
		<h1>北京时间</h1>
		<h2>当前时间:{(new Date()).toLocaleString()}</h2>
		</div>)
		ReactDOM.render(ele07, document.getElementById('app7'))
	}
	window.setInterval(tick, 1000)
	console.log('\n08-react核心-虚拟DOM')
	var cnt = 0;
	var sum = '';
	for(var item in document.getElementsByTagName('div')){
		cnt += 1;
		sum += item;
	}
	console.log(cnt, sum);
	ReactDOM.render(log, document.getElementById('app8'))
	let Modal = function(){
		return (
		<div>
		<h3>你确定要退出吗</h3>
		<div>这是模态框的内容</div>
		</div>)
	}
	ReactDOM.render(
	<div>
	<Modal/><Modal/><Modal/>
	</div>, document.getElementById('app9'))
	let Hello = function(props){
		return (
		<div>
		<p>大家好</p>
		<p>{props.name}------{props.age}</p>
		</div>)
	}
	let App = function(){
		return (
		<div>
		<Hello name="ZS" age="18" />
		<Hello name="1S" age="20" />
		<Hello name="W" age="22" />
		</div>)
	}
	ReactDOM.render(<App/>, document.getElementById('app10'))
	ReactDOM.render(<Hello name="张胜男" age="20" />, document.getElementById('app11'))	
	let Clock = function(props){
		return (
		<div>
		<h1>北京时间</h1>
		<h2>当前时间:{props.date.toLocaleString()}</h2>
		</div>)
	}
	window.setInterval(function(){
		ReactDOM.render(<Clock date={new Date()} />, document.getElementById('app12'))
		ReactDOM.render(<Clock date={new Date()} />, document.getElementById('app13'))
	}, 1000)
	console.log('\n14-es6-class类')
	/* function Person14(name, age){
		this.name=name;
		this.age = age;
	}
	Person14.prototype.sayHi=function(){
		console.log('大家好,我是'+this.name);
	}
	Person14.prototype.eat = function(){
		console.log('我能吃.');
	}*/
	class Person14 {
		constructor(name, age) {
		    this.name = name;
		    this.age = age;
		}
		sayHi(){
			console.log('大家好,我是'+this.name);
		}
		eat(){
			console.log('我能吃.');
		}
	}
	var p14 = new Person14('ZS', 20);
	p14.sayHi();
	p14.eat();
	console.log(p14);
	ReactDOM.render(log, document.getElementById('app14'))
	console.log('\n15-es6-extends继承')
	class Person15 {
		constructor(name, age) {
		    this.name = name;
		    this.age = age;
		}
		speak(){
			console.log('大家好,我是'+this.name);
		}
		eat(){
			console.log('我能吃.');
		}
	}
	class Chinese extends Person15 {
		constructor(name, age) {
			super(name, age);
		}
		color = 'yellow';
		sayHello(){
			console.log('今天吃了没?');
		}
	}
	class African extends Person15 {
		constructor(name, age) {
			super(name, age);
		}
		color = 'black';
		teech = 'white';
		run(){
			console.log('跑得飞快!');
		}
	}
	var c15 = new Chinese('小明', 18);
	var a15 = new African('小黑', 30);
	console.log(c15);
	console.log(a15);
	ReactDOM.render(log, document.getElementById('app15'))
	class Hello16 extends React.Component {
		constructor(props){
			super(props)
		}
		render(){
			return (
			<div>Hello world</div>)
		}
	}
	ReactDOM.render(<Hello16/>, document.getElementById('app16'))
	class Hello17 extends React.Component {
		constructor(props){
			super(props)
		}
		render(){
			return (
			<div>大家好--{this.props.name}--{this.props.age}</div>)
		}
	}
	ReactDOM.render(<Hello17 name="ZS" age="18" />, document.getElementById('app17'))
	class Hello18 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				msg: '你好啊'
			}
		}
		render(){
			return (
			<div>大家好--{this.props.name}--{this.props.age}--我自己的数据--{this.state.msg}</div>)
		}
	}
	ReactDOM.render(<Hello18 name="ZS" age="18" />, document.getElementById('app18'))
	class Clock19 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				name: 'ZS',
				date: new Date()
			}
		}
		render(){
			return (
			<div>
			<h1>北京时间</h1>
			<h2>当前时间:{this.state.date.toLocaleString()}</h2>
			<p>大家好,我的名字是{this.state.name}</p>
			</div>)
		}
		componentDidMount(){
			this.timer = window.setInterval(function(){
				this.setState({
					name: '1S',
					date: new Date()
				})
			}.bind(this), 1000)
		}
		componentWillUnmount(){
			window.clearInterval(this.timer)
		}
	}
	ReactDOM.render(<Clock19/>, document.getElementById('app19'))
	class Clock20 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				name: 'ZS',
				date: new Date()
			}
		}
		render(){
			return (
			<div>
			<h1>北京时间</h1>
			<h2>当前时间:{this.state.date.toLocaleString()}</h2>
			</div>)
		}
		componentDidMount(){
			this.timer = window.setInterval(function(){
				this.setState({
					date: new Date()
				})
			}.bind(this), 1000)
		}
		componentWillUnmount(){
			window.clearInterval(this.timer)
		}
	}
	ReactDOM.render(<Clock20/>, document.getElementById('app20'))
});
