$(function() {
	for (var i = 0; i <= $('ul>li').size(); i++) {
		let target = $('<div id="app' + i + '"></div>');
		$('ul>li').eq(i).append(target);
		$('html,body').on('mouseout', function(){
			$('ul>li>div').hide();
		});
		$('ul>li').eq(i).on('mouseover', function(){
			target.show();
		});
	}
	
	let log = React.createElement('div', { style: { color: '#ff0000' } }, '打开控制台查看')
	let Hello011 = function(){
		return (
		<div>函数组件 这是!</div>)
	}
	class Hello012 extends React.Component {
		render(){
			return (
			<div>类组件 这是!</div>)
		}
	}
	ReactDOM.render(<div>
	<Hello011/><Hello012/>
	</div>, document.getElementById('app0'))
	class Child02 extends React.Component {
		constructor(props){
			super(props)
		}
		state = {
			name: '小李',
			age: 100
		}
		render(){
			return <div>哈哈-{this.state.name}-{this.state.age}</div>
		}
	}
	ReactDOM.render(<Child02/>, document.getElementById('app1'))
	class Child03 extends React.Component {
		state = {
			name: '张山'
		}
		render(){
			return <div>哈哈-{this.state.name}</div>
		}
		componentWillMount(){
			console.warn('componentWillMount')
		}
		componentDidMount(){
			this.setState({
				name: '小李'
			})
			console.warn('componentDidMount')
		}
		componentDidUpdate(){
			console.warn('componentDidUpdate')
		}
	}
	ReactDOM.render(<Child03/>, document.getElementById('app2'))
	let Child041 = function(props){
		return <div>函数组件-{props.name}-{props.age}</div>
	}
	class Child042 extends React.Component {
		constructor(props){
			super(props)
		}
		render(){
			return <div>类组件-{this.props.name}-{this.props.age}</div>
		}
	}
	ReactDOM.render(<div>
	<Child041 name="小李" age={30} /><Child042 name="小李" age={30} />
	</div>, document.getElementById('app3'))
	class Child05 extends React.Component {
		state = {
			time: new Date()
		}
		render(){
			return (
			<div>
			<h3>时间更新</h3>
			<p>{this.state.time.toLocaleString()}</p>
			</div>)
		}
		componentDidMount(){
			window.setInterval(function(){
				this.setState({
					time: new Date()
				})
			}.bind(this), 1000)
		}
	}
	ReactDOM.render(<Child05/>, document.getElementById('app4'))
	let ele05 = (
	<div>{/* 我是注释 */}
	<h1>这是一个标题</h1>
	<p>这是内容</p>
	</div>)
	let Hello051 = function(){
		return <div>hello react</div>
	}
	class Hello052 extends React.Component {
		render(){
			return <div>单独抽离出来的Hello组件</div>
		}
	}
	class World extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				msg: '哈哈'
			}
		}
		render(){
			return <div>这是World组件-{this.state.msg}-{this.props.name}-{this.props.age}</div>
		}
	}
	ReactDOM.render(<div>{ele05}
	<Hello051/><Hello052/><World name="ZS" age="18"/>
	</div>, document.getElementById('app5'))
	console.log('\n06-函数组件和类组件的最后总结区别');
	function func1(){}
	var func2 = function(){}
	var func3 = new Function('a', 'b', 'console.log(a+b)');
	func3(1, 2);
	console.log(func3 instanceof Object);
	console.dir(func3);
	var func4 = function(){
		console.log('人生的巅峰');
	}
	func4();
	var obj1 = {
		sayHi: function(){
			console.log('人生的巅峰');
		}
	}
	obj1.sayHi();
	(function(){
		console.log('人生的巅峰');
	})();
	var func5 = function(){
		console.log('普通函数的this:'+this);
	}
	func5();
	(function(){
		console.log('立即执行函数的this:'+this);
	})();
	var obj2 = {
		sayHi: function(){
			console.log('对象方法的this:'+this);
		}
	}
	obj2.sayHi();
	$('#btn').on('click', function(){
		console.log('绑定事件函数的this:'+this);
		this.disabled = true;
		window.setTimeout(function(){
			this.disabled = false;
		}.bind(this), 2000);
	})
	window.setTimeout(function(){
		console.log('定时器的this:'+this);
	}, 1000);
	var obj3 = {
		name: 'andy'
	}
	var func6 = function(arr){
		console.log(this, arr);
	}
	func6.call(obj3, 20);
	func6.apply(obj3, ['pink']);
	var arr = [1, 66, 3, 99, 4];
	var min = Math.min.apply(Math, arr);
	var max = Math.max.apply(Math, arr);
	console.log(min, max);
	var func7 = function(a, b){
		console.log(this, a+b);
	}
	func7.bind(obj3, 1, 2)();
	ReactDOM.render(log, document.getElementById('app6'))
	class Child07 extends React.Component {
		constructor(props){
			super(props)
		}
		render(){
			return <button onClick={this.fn}>按钮{this.props.age}</button>
		}
		fn(){
			console.log('我被点击了')
		}
	}
	ReactDOM.render(<Child07 age={30}/>, document.getElementById('app7'))
	class Child08 extends React.Component {
		constructor(props){
			super(props)
		}
		state = {
			name: 'ZS'
		}
		render(){
			return (
			<div>
			<button style={{display:'block'}}>按钮{this.props.age}</button><br/>
			<button style={{display:'block'}} onClick={this.fn1.bind(this)}>按钮1-bind</button>
			<button style={{display:'block'}} onClick={this.fn2}>按钮2-属性初始化语法</button>
			<button style={{display:'block'}} onClick={()=>{this.fn3()}}>按钮3-箭头函数</button>
			</div>)
		}
		fn(){
			console.log(this, this.state.name)
		}
		fn1(){
			console.log(this, this.state.name)
		}
		fn2 = ()=>{
			console.log(this, this.state.name)
		}
		fn3(){
			console.log(this, this.state.name)
		}
	}
	ReactDOM.render(<Child08 age={30}/>, document.getElementById('app8'))
	ReactDOM.render(<Child08 age={30}/>, document.getElementById('app11'))
	class Event09 extends React.Component {
		render(){
			return (
			<div>
			<a href="#" onClick={this.fn}>前端</a>
			<button style={{display:'block'}} onClick={this.fn}>点我注册事件</button>
			</div>)
		}
		fn(e){
			e.preventDefault()
		}
	}
	ReactDOM.render(<Event09/>, document.getElementById('app9'))
	class Event10 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				msg: 'hello react'
			}
		}
		render(){
			return (
			<div>
			<p>{this.state.msg}</p>
			<a>前端</a>
			<button style={{display:'block'}} onClick={()=>{this.fn()}}>点我修改msg</button>
			</div>)
		}
		fn(){
			this.setState({
				msg: '呵呵'
			})
		}
	}
	ReactDOM.render(<Event10/>, document.getElementById('app10'))
	class Event12 extends React.Component {
		constructor(props){
			super(props)
		}
		render(){
			return (
			<div>
			<ul>
			<li><button onClick={()=>{this.fn(1)}}>删除1</button></li>
			<li><button onClick={()=>{this.fn(2)}}>删除2</button></li>
			<li><button>删除3</button></li>
			</ul>
			</div>)
		}
		fn(id){
			console.log(id)
		}
	}
	ReactDOM.render(<Event12/>, document.getElementById('app12'))
	class Child13 extends React.Component {
		render(){
			return (
			<div>
			<button style={{display:'block'}}>按钮</button><br/>
			<button style={{display:'block'}}>按钮1-bind</button>
			<button style={{display:'block'}}>按钮2-属性初始化语法</button>
			<button style={{display:'block'}} onClick={()=>{this.fn(123)}}>按钮3-箭头函数</button>
			</div>)
		}
		fn(num){
			console.log('get:'+num)
		}
	}
	ReactDOM.render(<Child13/>, document.getElementById('app13'))
	class Child14 extends React.Component {
		render(){
			return (
			<div>
			<button style={{display:'block'}} onClick={this.fn}>按钮</button><br/>
			<button style={{display:'block'}} onClick={this.fn1.bind(this,123,456)}>按钮1-bind</button>
			<button style={{display:'block'}} onClick={this.fn2}>按钮2-属性初始化语法</button>
			<button style={{display:'block'}} onClick={(e)=>{this.fn3(e)}}>按钮3-箭头函数</button>
			</div>)
		}
		fn(e){
			console.log('fn:'+e)
		}
		fn1(num1, num2, e){
			console.log('fn1:'+e)
		}
		fn2 = (e)=>{
			console.log('fn2:'+e)
		}
		fn3(e){
			console.log('fn3:'+e)
		}
	}
	ReactDOM.render(<Child14/>, document.getElementById('app14'))
	class Child15 extends React.Component {
		state = {
			list1: ['ZS', '1S', 'W'],
			list2: [
				{id: 1, name: '春'},
				{id: 2, name: '飞'},
				{id: 3, name: '莲'}
			]
		}
		render(){
			return (
			<div>
			{this.state.list1.map((v1, i)=>{
				return (
				<span>
				{this.state.list2.map((v2)=>{
					if(i+1 === v2.id){
						return <p key={v2.id}>{v2.id}-{v2.name}-{v1}</p>
					}
				})}
				</span>)
			})}
			</div>)
		}
	}
	ReactDOM.render(<Child15/>, document.getElementById('app15'))
	var CommentItem = function(props){
		return (
		<li>
		<p>评论人:{props.name}</p>
		<p>评论内容:{props.content}</p>
		</li>
		)
	}
	class CommentList extends React.Component {
		state = {
			list: [
				{id: 1, name: '春春', content: '今天好冷啊'},
				{id: 2, name: '飞飞', content: '今天好热啊'},
				{id: 3, name: '涛涛', content: '你俩是傻不'}
			]
		}
		render(){
			return (
			<div>
			<h3>评论列表</h3>
			<ul>
			{this.state.list.map((item)=>{
				return <CommentItem key={item.id} name={item.name} content={item.content} />
			})}
			</ul>
			</div>)
		}
	}
	ReactDOM.render(<CommentList/>, document.getElementById('app16'))
	var Welcome = function(){
		return <div>欢迎回来,尊贵的V12</div>
	}
	var PreLogin = function(){
		return <div>你好,请先登录</div>
	}
	class App17 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				islogin: false
			}
		}
		render(){
			if(this.state.islogin){
				return <Welcome/>
			}else{
				return <PreLogin/>
			}
		}
	}
	ReactDOM.render(<App17/>, document.getElementById('app17'))
	class Score extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				score: 90
			}
		}
		render(){
			var content = null
			if(this.state.score >= 90){
				content = <p>上优</p>
			}else if(this.state.score >= 80){
				content = <p>优</p>
			}else if(this.state.score >= 70){
				content = <p>良</p>
			}else if(this.state.score >= 60){
				content = <p>及格</p>
			}else{
				content = <p>不及格</p>
			}
			return (
			<div>
			<h3>提示消息</h3>
			<p>你本次的成绩是,</p>
			{content}
			</div>)
		}
	}
	ReactDOM.render(<Score/>, document.getElementById('app18'))
	class App19 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				age: 18
			}
		}
		render(){
			return (
			<div>
			<h3>提示消息</h3>
			{this.state.age>=18?<p>成年人</p>:<p>未成年</p>}
			</div>)
		}
	}
	ReactDOM.render(<App19/>, document.getElementById('app19'))
	class App20 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				age: 18
			}
		}
		render(){
			if(this.state.age < 18){
				return null
			}
			return (
			<div>
			<h3>提示消息</h3>
			<p>少儿不宜</p>
			</div>)
		}
	}
	ReactDOM.render(<App20/>, document.getElementById('app20'))
	class List21 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				list: ['张山', '小赵', '王五', '李四']
			}
		}
		render(){
			var content = this.state.list.map((item, i)=>{
				return <li key={i}>{item}</li>
			})
			return (
			<div>
			<h3>人物列表</h3>
			<ul>{content}</ul>
			</div>)
		}
	}
	ReactDOM.render(<List21/>, document.getElementById('app21'))
	class List22 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				list: [
					{id: 1, name: '张山', age: 18, sex: '男'},
					{id: 2, name: '李四', age: 19, sex: '男'},
					{id: 3, name: '王五', age: 20, sex: '女'}
				]
			}
		}
		render(){
			var content = this.state.list.map((item)=>{
				return (
				<tr key={item.id}>
				<td>{item.id}</td>
				<td>{item.name}</td>
				<td>{item.age}</td>
				<td>{item.sex}</td>
				</tr>)
			})
			return (
			<table>
			<tbody>{content}</tbody>
			</table>)
		}
	}
	ReactDOM.render(<List22/>, document.getElementById('app22'))
	class Child23 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				list1: ['张山', '王五', '李四'],
				list2: [
					{id: 1, name: '张山'},
					{id: 2, name: '王五'},
					{id: 3, name: '李四'}
				]
			}
		}
		render(){
			return (
			<table style={{border:'1px solid #ccc',color:'#f00'}}>
			<tbody>
			{this.state.list1.map((v1, i)=>{
				return (
				<div>
				{this.state.list2.map((v2)=>{
					if(i+1 === v2.id){
						return (
						<tr key={v2.id}>
						<td>{v2.id}</td>
						<td>{v2.name}</td>
						<td>{v1}</td>
						</tr>)
					}
				})}
				</div>)
			})}
			</tbody>
			</table>)
		}
	}
	ReactDOM.render(<Child23/>, document.getElementById('app23'))
	class Comment24 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				list: [
					{id: 1, name: '张山', content: '沙发'},
					{id: 2, name: '李四', content: '板凳'},
					{id: 3, name: '王五', content: '卖瓜子'},
					{id: 4, name: '赵六', content: '今天吃了没'}
				]
			}
		}
		render(){
			return (
			<div>
			<h1>评论</h1>
			<ul>
			{this.state.list.map((item)=>{
				return (
				<li key={item.id}>
				<h3>评论人:{item.name}</h3>
				<p>评论内容:{item.content}</p>
				</li>)
			})}
			</ul>
			</div>)
		}
	}
	ReactDOM.render(<Comment24/>, document.getElementById('app24'))
	var Item = function(props){
		return (
		<li>
		<h3>评论人:{props.name}</h3>
		<p>评论内容:{props.content}</p>
		</li>)
	}
	class Comment25 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				list: [
					{id: 1, name: '张山', content: '沙发'},
					{id: 2, name: '李四', content: '板凳'},
					{id: 3, name: '王五', content: '卖瓜子'},
					{id: 4, name: '赵六', content: '今天吃了没'}
				]
			}
		}
		render(){
			return (
			<div>
			<h1>评论</h1>
			<ul>
			{this.state.list.map((item)=>{
				return (
				<Item key={item.id} name={item.name} content={item.content} />)
			})}
			</ul>
			</div>)
		}
	}
	ReactDOM.render(<Comment25/>, document.getElementById('app25'))
	class Comment26 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				list: [
					{id: 1, name: '张山', content: '沙发'},
					{id: 2, name: '李四', content: '板凳'},
					{id: 3, name: '王五', content: '卖瓜子'},
					{id: 4, name: '赵六', content: '今天吃了没'}
				],
				bgcolor: 'pink'
			}
		}
		render(){
			return (
			<div style={{background:this.state.bgcolor}}>
			<h1>评论案例</h1>
			<ul style={{listStyle:'none'}}>
			{this.state.list.map((item)=>{
				return (
				<Item key={item.id} name={item.name} content={item.content} />)
			})}
			</ul>
			</div>)
		}
	}
	ReactDOM.render(<Comment26/>, document.getElementById('app26'))
	class Form27 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				username: 'hello react'
			}
		}
		render(){
			return <input type="text" value={this.state.username} onInput={(e)=>{this.handleInput(e)}} />
		}
		handleInput(e){
			this.setState({
				username: e.target.value
			})
		}
	}
	ReactDOM.render(<Form27/>, document.getElementById('app27'))
	class Form28 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				username: 'hello react',
				content: '我是内容'
			}
		}
		render(){
			return (
			<div>
			<h3>INPUT</h3>
			<input type="text" value={this.state.username} onInput={(e)=>{this.handleInput1(e)}} />
			<h3>TEXTAREA</h3>
			<textarea value={this.state.content} onInput={(e)=>{this.handleInput2(e)}} />
			</div>)
		}
		handleInput1(e){
			this.setState({
				username: e.target.value
			})
		}
		handleInput2(e){
			this.setState({
				content: e.target.value
			})
		}
	}
	ReactDOM.render(<Form28/>, document.getElementById('app28'))
	class Form29 extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				username: 'hello react',
				content: '我是内容',
				city: 4
			}
		}
		render(){
			return (
			<div>
			<h3>INPUT</h3>
			<input name="username" type="text" value={this.state.username} onInput={(e)=>{this.handleInput(e)}} />
			<h3>TEXTAREA</h3>
			<textarea name="content" value={this.state.content} onInput={(e)=>{this.handleInput(e)}} />
			<h3>SELECT</h3>
			<select name="city" value={this.state.city} onInput={(e)=>{this.handleInput(e)}}>
			<option value="1">北京</option>
			<option value="2">上海</option>
			<option value="3">广州</option>
			<option value="4">深圳</option>
			</select>
			</div>)
		}
		handleInput(e){
			this.setState({
				[e.target.name]: e.target.value
			})
		}
	}
	ReactDOM.render(<Form29/>, document.getElementById('app29'))
	ReactDOM.render(<Form29/>, document.getElementById('app30'))
	class Form31 extends React.Component {
		constructor(props){
			super(props)
			this.username = React.createRef()
		}
		render(){
			return (
			<div>
			<input type="text" ref={this.username} />
			<button onClick={()=>{this.get()}}>获取value值</button>
			</div>)
		}
		get(){
			console.log(this.username.current.value)
		}
	}
	ReactDOM.render(<Form31/>, document.getElementById('app31'))
	class Book extends React.Component {
		constructor(props){
			super(props)
			this.state = {
				list: [
					{id: 1, name: '红楼梦', desc: '一堆乱七八糟的破事'},
					{id: 2, name: '西游记', desc: '小时候的经典'},
					{id: 3, name: '权威指南', desc: 'JS程序员必读'},
				],
				index: 3,
				id: null,
				name: '',
				desc: ''
			}
		}
		render(){
			return (
			<div className="container">
			<div className="form">
			<input name="name" placeholder="书名" type="text" value={this.state.name} onChange={this.handleChange.bind(this)} />
			<input name="desc" placeholder="描述" type="text" value={this.state.desc} onChange={this.handleChange.bind(this)} />
			<button onClick={this.addBook.bind(this)}>+</button>
			</div>
			<table>
			<thead align="center">
			<tr><th>编号</th><th>书名</th><th>描述</th><th>操作</th></tr>
			</thead>
			<tbody align="center">
			{this.state.list.map((item, i)=>{
				return (
				<tr key={item.id}>
				<td>{i+1}</td>
				<td>{item.name}</td>
				<td>{item.desc}</td>
				<td>
				<a href="#" onClick={this.editBook.bind(this, item)}>编辑</a>
				<span> | </span>
				<a href="#" onClick={this.delBook.bind(this, item.id)}>删除</a>
				</td>
				</tr>)
			})}
			</tbody>
			</table>
			</div>)
		}
		handleChange(e){
			var {name, value} = e.target
			this.setState({
				[name]: value
			})
		}
		addBook(){
			var list = []
			if(this.state.id){
				list = this.state.list.map((item)=>{
					if(item.id === this.state.id){
						return {
							id: item.id,
							name: this.state.name?this.state.name:'空',
							desc: this.state.desc?this.state.desc:'空'
						}
					}else{
						return item
					}
				})
			}else{
				var index = this.state.index + 1
				list = this.state.list.concat({
					id: index,
					name: this.state.name?this.state.name:'空',
					desc: this.state.desc?this.state.desc:'空'
				})
			}
			this.setState({
				list: list,
				index: index,
				id: null,
				name: '',
				desc: ''
			})
		}
		editBook(book, e){
			e.preventDefault()
			this.setState({
				id: book.id,
				name: book.name,
				desc: book.desc,
			})
		}
		delBook(id, e){
			e.preventDefault()
			var list = this.state.list.filter((item)=>{
				return item.id !== id
			})
			this.setState({
				list: list
			})
		}
	}
	ReactDOM.render(<Book/>, document.getElementById('app32'))
});
