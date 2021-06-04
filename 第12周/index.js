console.log('03原型及原型链：');

function Person3(name, age) {
	this.name = name;
	this.age = age;
	this.eat = function() {
		console.log("吃好吃的");
	};
}
Person3.prototype.sex = "男";
Person3.prototype.sayHi = function() {
	console.log("真好");
};
var per = new Person3("小明", 20);
per.sayHi();
console.dir(per);
console.dir(Person3);
console.log(per.__proto__ == Person3.prototype);

console.log('\n04原型的指向是否可以改变：');

function Person41(age) {
	this.age = age;
	console.log(this);
}
Person41.prototype.eat = function() {
	console.log(this);
	console.log("吃了什么");
};
var per = new Person41(10);
per.eat();
console.log(per);

function Student41() {}
Student41.prototype.study = function() {
	console.log("学习");
};
Student41.prototype = {
	eat: function() {
		console.log("吃的真好");
	}
};
var stu = new Student41();
stu.eat();

function Person42(age) {
	this.age = 10;
}
Person42.prototype.eat = function() {
	console.log("人的吃");
};

function Student42() {}
Student42.prototype.sayHi = function() {
	console.log("你好");
};
Student42.prototype = new Person42(10);
var stu = new Student42();
stu.eat();
console.log('\n05原型最终指向了哪里：');

function Person5() {}
Person5.prototype.eat = function() {
	console.log("吃东西");
};
var per = new Person5();
console.dir(per);
console.dir(Person5);
console.log(per.__proto__ == Person5.prototype);
console.log(per.__proto__.__proto__ == Person5.prototype.__proto__);
console.log(Person5.prototype.__proto__ == Object.prototype);
console.log(Object.prototype.__proto__);
console.log('\n06原型指向改变如何添加方法和访问：');

function Person61(age) {
	this.age = age;
}
Person61.prototype.eat = function() {
	console.log("吃东西");
};

function Student61(sex) {
	this.sex = sex;
}
Student61.prototype.sayHi = function() {
	console.log("好哦");
};
Student61.prototype = new Person61(10);
var stu = new Student61("男");
stu.eat();

function Person62(age) {
	this.age = age;
}
Person62.prototype.eat = function() {
	console.log("吃东西");
};

function Student62(sex) {
	this.sex = sex;
}
Student62.prototype = new Person62(10);
Student62.prototype.sayHi = function() {
	console.log("你好");
};
var stu = new Student62("男");
stu.eat();
stu.sayHi();
console.dir(stu);

function Person63(age) {
	this.age = age;
}
Person63.prototype = {
	eat: function() {
		console.log("吃");
	}
};
Person63.prototype.sayHi = function() {
	console.log("你好");
};
var per = new Person63(10);
per.sayHi();
console.log('\n07实例对象的属性和原型对象中的属性重名问题：');

function Person7(age, sex) {
	this.age = age;
	this.sex = sex;
}
Person7.prototype.sex = "女";
var per = new Person7(10, "男");
console.log(per.sex);
console.log(per.fdsfdsfsdfds);
Person7.prototype.sex = "男";
per.sex = "人";
console.log(per.sex);
console.dir(per);
console.log('\n08一个很神奇的原型链：');
var divObj = document.body.appendChild(document.createElement('div'));
console.dir(divObj);
console.log('\n09原型链继承：');

function Person9(name, age, sex) {
	this.name = name;
	this.sex = sex;
	this.age = age;
}
Person9.prototype.eat = function() {
	console.log("吃东西");
};
Person9.prototype.sleep = function() {
	console.log("睡觉");
};
Person9.prototype.play = function() {
	console.log("玩游戏");
};

function Student9(score) {
	this.score = score;
}
Student9.prototype = new Person9("小明", 10, "男");
Student9.prototype.study = function() {
	console.log("学习很累很累的哦.");
};
var stu = new Student9(100);
console.log(stu.name);
console.log(stu.age);
console.log(stu.sex);
stu.eat();
stu.play();
stu.sleep();
console.log("下面的是学生对象中自己有的,");
console.log(stu.score);
stu.study();
console.log('\n10继承案例：');

function Animal(name, weight) {
	this.name = name;
	this.weight = weight;
}
Animal.prototype.eat = function() {
	console.log("吃");
};

function Dog(color) {
	this.color = color;
}
Dog.prototype = new Animal("哮天犬", "50kg");
Dog.prototype.bitePerson = function() {
	console.log("哼~汪汪~咬死你");
};

function ErHa(sex) {
	this.sex = sex;
}
ErHa.prototype = new Dog("黑白色");
ErHa.prototype.playHost = function() {
	console.log("哈哈");
};
var erHa = new ErHa("雄性");
console.log(erHa.name, erHa.weight, erHa.color);
erHa.eat();
erHa.bitePerson();
erHa.playHost();
console.log('\n11借用构造函数：');

function Person111(name, age, sex, weight) {
	this.name = name;
	this.age = age;
	this.sex = sex;
	this.weight = weight;
}
Person111.prototype.sayHi = function() {
	console.log("您好");
};

function Student111(score) {
	this.score = score;
}
Student111.prototype = new Person111("小明", 10, "男", "50kg");
var stu1 = new Student111("100");
console.log(stu1.name, stu1.age, stu1.sex, stu1.weight, stu1.score);
stu1.sayHi();
var stu2 = new Student111("120");
stu2.name = "张三";
stu2.age = 20;
stu2.sex = "女";
console.log(stu2.name, stu2.age, stu2.sex, stu2.weight, stu2.score);
stu2.sayHi();
var stu3 = new Student111("130");
console.log(stu3.name, stu3.age, stu3.sex, stu3.weight, stu3.score);
stu3.sayHi();

function Person112(name, age, sex, weight) {
	this.name = name;
	this.age = age;
	this.sex = sex;
	this.weight = weight;
}
Person112.prototype.sayHi = function() {
	console.log("您好");
};

function Student112(name, age, sex, weight, score) {
	Person112.bind(this, name, age, sex, weight)();
	this.score = score;
}
var stu1 = new Student112("小明", 10, "男", "10kg", "100");
console.log(stu1.name, stu1.age, stu1.sex, stu1.weight, stu1.score);
var stu2 = new Student112("小红", 20, "女", "20kg", "120");
console.log(stu2.name, stu2.age, stu2.sex, stu2.weight, stu2.score);
var stu3 = new Student112("小丽", 30, "妖", "30kg", "130");
console.log(stu3.name, stu3.age, stu3.sex, stu3.weight, stu3.score);
console.log('\n12组合继承：');

function Person12(name, age, sex) {
	this.name = name;
	this.age = age;
	this.sex = sex;
}
Person12.prototype.sayHi = function() {
	console.log("我想说hello");
};

function Student12(name, age, sex, score) {
	Person12.call(this, name, age, sex);
	this.score = score;
}
Student12.prototype = new Person12();
Student12.prototype.eat = function() {
	console.log("吃肉");
};
var stu = new Student12("小李", 20, "男", 98);
console.log(stu.name, stu.age, stu.sex, stu.score);
stu.sayHi();
stu.eat();
var stu2 = new Student12("小张", 200, "女", 80);
console.log(stu2.name, stu2.age, stu2.sex, stu2.score);
stu2.sayHi();
stu2.eat();
console.log('\n13拷贝继承：');
var obj1 = {
	name: "小张",
	age: 20,
	sleep: function() {
		console.log("睡觉了");
	}
};
var obj2 = obj1;
console.log(obj2.name, obj2.age);
obj2.sleep();
var obj1 = {
	name: "小李",
	age: 20,
	sleep: function() {
		console.log("睡觉了");
	}
};
var obj2 = {};
for (var key in obj1) {
	obj2[key] = obj1[key];
}
console.log(obj2.name);

function Person13() {}
Person13.prototype.age = 10;
Person13.prototype.sex = "男";
Person13.prototype.height = 100;
Person13.prototype.play = function() {
	console.log("玩的好开心");
};
var obj2 = {};
for (var key in Person13.prototype) {
	obj2[key] = Person13.prototype[key];
}
console.dir(obj2);
obj2.play();
console.log('\n14总结继承：');
console.log('\n15逆推继承看原型：');

function F151(age) {
	this.age = age;
}

function F152(age) {
	this.age = age;
}
F152.prototype = new F151(10);

function F153(age) {
	this.age = age;
}
F153.prototype = new F152(20);
var f3 = new F153(30);
console.log(f3.age);
console.log('\n16函数的角色：');

function f161() {
	console.log("我是函数");
}
f161();
var ff = function() {
	console.log("我也是一个函数");
};
ff();
console.log('\n17函数声明和函数表达式的区别：');
if (true) {
	function f171() {
		console.log("哈哈,坏人");
	}
} else {
	function f171() {
		console.log("好人");
	}
}
f171();
var ff;
if (true) {
	ff = function() {
		console.log("哈哈,坏人");
	};
} else {
	ff = function() {
		console.log("好人");
	};
}
ff();
console.log('\n18函数中的this指向的问题：');
"use strict";

function f181() {
	console.log(this);
}
f181();
window.setTimeout(function() {
	console.log(this);
}, 0);

function Person18() {
	console.log(this);
	this.sayHi = function() {
		console.log(this);
	};
}
Person18.prototype.eat = function() {
	console.log(this);
};
var per = new Person18();
console.log(per);
per.sayHi();
per.eat();
console.log('\n19函数的不同的调用方式：');

function f191() {
	console.log("文能提笔控萝莉");
}
f191();

function F191() {
	console.log("我是构造函数,我骄傲");
}
var f = new F191();

function Person19() {
	this.play = function() {
		console.log("玩代码");
	};
}
var per = new Person19();
per.play();
console.log('\n20函数也是对象：');

function F201() {}
console.dir(F201);
console.dir(Math);

function F202(name) {
	this.name = name;
}
console.dir(F202);
var ff = new Function("num1", "num2", "return num1+num2");
console.log(ff(10, 20));
console.log(ff.__proto__ == Function.prototype);
console.dir(ff);
console.dir(Function);
console.log('\n21数组的函数调用：');
var arr = [
	function() {
		console.log("十一假期快乐");
	},
	function() {
		console.log("十一假期开心");
	},
	function() {
		console.log("十一假期健康");
	},
	function() {
		console.log("十一假期安全");
	},
	function() {
		console.log("十一假期如意");
	}
];
arr.forEach(function(ele) {
	ele();
});
console.log('\n22递归：');
var i = 0;

function f221() {
	i++;
	if (i < 5) {
		f221();
	}
	console.log("从前有个山,山里有个庙,庙里有个和尚给小和尚讲故事:");
}
f221();
console.log('\n23递归的案例：');
var sum = 0;
for (var i = 1; i <= 5; i++) {
	sum += i;
}
console.log(sum);

function getSum(x) {
	if (x == 1) {
		return 1;
	}
	return x + getSum(x - 1);
}
console.log(getSum(5));

function getEverySum(x) {
	if (x < 10) {
		return x;
	}
	return x % 10 + getEverySum(parseInt(x / 10));
}
console.log(getEverySum(1364));

function getFib(x) {
	if (x == 1 || x == 2) {
		return 1
	}
	return getFib(x - 1) + getFib(x - 2);
}
console.log(getFib(12));
