$(() => {
	var div = () => {
		return $('#app>div:first').clone(true).insertAfter('#app>div:last').css('display', 'inline-block')
			.get(0);
	}
	echarts.init(div()).setOption({
		title: {
			text: '成绩',
			link: 'http://www.baidu.com',
			textStyle: {
				color: 'red'
			}
		},
		xAxis: {
			type: 'category',
			data: ['小明', '小红', '小王']
		},
		yAxis: {
			type: 'value'
		},
		series: [{
			name: '语文',
			type: 'bar',
			data: [70, 92, 87]
		}]
	});
	echarts.init(div()).setOption({
		title: {
			text: '成绩展示',
			textStyle: {
				color: 'red'
			},
			borderWidth: 5,
			borderColor: 'blue',
			borderRadius: 5,
			// left: 50,
			// top: 10
		},
		tooltip: {
			trigger: 'axis',
			triggerOn: 'click',
			formatter: (arg) => {
				return arg[0].name + '的分数是' + arg[0].data;
			}
		},
		toolbox: {
			feature: {
				saveAsImage: {},
				dataView: {},
				restore: {},
				dataZoom: {},
				magicType: {
					type: ['bar', 'line']
				}
			}
		},
		legend: {
			data: ['语文', '数学']
		},
		xAxis: {
			type: 'category',
			data: xAxisData1
		},
		yAxis: {
			type: 'value'
		},
		series: [{
			name: '语文',
			type: 'bar',
			markPoint: {
				data: [{
					type: 'max',
					name: '最大值'
				}, {
					type: 'min',
					name: '最小值'
				}]
			},
			markLine: {
				data: [{
					type: 'average',
					name: '平均值'
				}]
			},
			label: {
				show: true,
				rotate: 60,
				position: 'top'
			},
			barWidth: '30%',
			data: yAxisData11
		}, {
			name: '数学',
			type: 'bar',
			data: yAxisData12
		}]
	});
	echarts.init(div()).setOption({
		xAxis: {
			type: 'category',
			data: xAxisData2
		},
		yAxis: {
			type: 'value'
		},
		series: [{
			name: '康师傅',
			type: 'line',
			data: yAxisData21,
			markPoint: {
				data: [{
					type: 'max'
				}, {
					type: 'min'
				}]
			},
			markLine: {
				data: [{
					type: 'average'
				}]
			},
			markArea: {
				data: [
					[{
						xAxis: '1月'
					}, {
						xAxis: '2月'
					}],
					[{
						xAxis: '7月'
					}, {
						xAxis: '8月'
					}]
				]
			},
			stack: 'all',
			smooth: true,
			lineStyle: {
				color: 'green',
				type: 'solid'
			},
			areaStyle: {
				color: 'pink'
			}
		}, {
			type: 'line',
			data: yAxisData22,
			stack: 'all'
		}]
	});
	echarts.init(div()).setOption({
		xAxis: {
			type: 'category',
			scale: true,
			data: xAxisData2,
			boundaryGap: false
		},
		yAxis: {
			type: 'value',
			scale: true
		},
		series: [{
			name: '康师傅',
			type: 'line',
			data: yAxisData23
		}]
	});
	var xyAxisData3s = [];
	xyAxisData3.forEach((v, i, arr) => {
		xyAxisData3s.push([v.height, v.weight]);
	});
	echarts.init(div()).setOption({
		xAxis: {
			type: 'value',
			scale: true
		},
		yAxis: {
			type: 'value',
			scale: true
		},
		series: [{
			type: 'effectScatter',
			data: xyAxisData3s,
			rippleEffect: {
				scale: 10
			},
			showEffectOn: 'emphasis',
			itemStyle: {
				color: (arg) => {
					var bmi = arg.data[1] / (arg.data[0] / 100 * (arg.data[0] / 100));
					if (bmi > 28) {
						return 'red';
					} else {
						return 'green';
					}
				}
			},
			symbolSize: (arg) => {
				var bmi = arg[1] / (arg[0] / 100 * (arg[0] / 100));
				if (bmi > 28) {
					return 20;
				} else {
					return 5;
				}
			}
		}]
	});
	echarts.init(div()).setOption({
		dataZoom: [{
			type: 'slider',
			xAxisIndex: 0
		}, {
			type: 'slider',
			yAxisIndex: 0,
			start: 0,
			end: 80
		}],
		toolbox: {
			feature: {
				dataZoom: {}
			}
		},
		grid: {
			show: true,
			borderWith: 10,
			borderColor: 'red',
			// left: 120,
			// top: 120,
			// width: 300,
			// height: 150
		},
		xAxis: {
			type: 'category',
			data: xAxisData1,
			position: 'top'
		},
		yAxis: {
			type: 'value',
			position: 'right'
		},
		series: [{
			name: '语文',
			type: 'bar',
			markPoint: {
				data: [{
					type: 'max',
					name: '最大值'
				}, {
					type: 'min',
					name: '最小值'
				}]
			},
			markLine: {
				data: [{
					type: 'average',
					name: '平均值'
				}]
			},
			label: {
				show: true,
				rotate: 60,
				position: 'top'
			},
			barWidth: '30%',
			data: yAxisData11
		}]
	});
	echarts.init(div()).setOption({
		series: [{
			type: 'pie',
			data: ivJsonData4,
			roseType: 'radius',
			label: {
				show: true,
				formatter: (arg) => {
					return arg.name + '平台' + arg.value + '元\n' + arg.percent + '%';
				}
			}
		}]
	});
	var e1 = echarts.init(div());
	$.get('./json/china.json', (ret) => {
		echarts.registerMap('chinaMap', ret);
		e1.setOption({
			geo: {
				type: 'map',
				map: 'chinaMap',
				center: [108.969122, 34.283494],
				zoom: 1.2,
				roam: true,
				label: {
					show: true
				}
			},
			visualMap: {
				min: 0,
				max: 300,
				inRange: {
					color: ['white', 'red']
				},
				calculable: true
			},
			series: [{
				type: 'map',
				data: ivJsonData5,
				geoIndex: 0
			}, {
				type: 'effectScatter',
				data: [{
					value: [108.969122, 34.283494]
				}],
				rippleEffect: {
					scale: 10
				},
				coordinateSystem: 'geo'
			}]
		});
	});
	var e2 = echarts.init(div());
	$.get('./json/anhui.json', (ret) => {
		echarts.registerMap('anhuiMap', ret);
		e2.setOption({
			geo: {
				type: 'map',
				map: 'anhuiMap',
				center: [116.507676, 31.752889],
				zoom: 1.2,
				roam: true,
				label: {
					show: true
				}
			}
		});
	});
	echarts.init(div()).setOption({
		radar: {
			shape: 'polygon',
			indicator: ivJsonData62
		},
		series: [{
			type: 'radar',
			data: ivJsonData61,
			label: {
				show: true
			},
			areaStyle: {}
		}]
	});
	echarts.init(div()).setOption({
		series: [{
			type: 'gauge',
			data: ivJsonData7,
			min: 50,
			max: 100
		}]
	});
});
