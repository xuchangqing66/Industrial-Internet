//动态数据导入，先给变量一个默认值，这只是一个默认值，在没有导入数据的时候，显示一下
//清洗前的数据计数
var ul1=[0,0,0,0,0],

ml1_1=[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
ml1_2=[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
ur1=[0, 0, 0, 0, 0],
mr1_1=[0,0,0,0,0,0,0,0,0,0],
mr1_2=[0,0,0,0,0,0,0,0,0,0];
//清洗后的数据计数
var ul2=[0,0,0,0,0],
ml2_1=[0,0,0,0,0,0,0,0,0,0,0,0],
ml2_2=[0,0,0,0,0,0,0,0,0,0,0,0],
ur2=[0,0,0,0,0],
mr2_1=[0,0,0,0,0,0,0,0,0,0],
mr2_2=[0,0,0,0,0,0,0,0,0,0];
//ajax写在这个页面的646行左右，下面是对ajax要求后端返回数据的注释
//后端传入的数据要求是一个二维数组，
//导入的接口：
//data[0][i]=>ul1=>左上的图表
//data[1][i]=>ml1_1=>左中的图表第一个数据（直接注入式攻击）
//data[2][i]=>ml1_2=>左中的图表第二个数据（简接注入式攻击）
//data[3][i]=>ur1=>右上的图表
//data[4][i]=>mr1_1=>右中的图表第一个数据（注入webshell）
//data[5][i]=>mr1_2=>右中的图表第二个数据（上传病毒文件）
//清洗的接口：
//data[0][i]=>ul2=>左上的图表
//data[1][i]=>ml2_1=>左中的图表第一个数据（直接注入式攻击）
//data[2][i]=>ml2_2=>左中的图表第二个数据（简接注入式攻击）
//data[3][i]=>ur2=>右上的图表
//data[4][i]=>mr2_1=>右中的图表第一个数据（注入webshell）
//data[5][i]=>mr2_2=>右中的图表第二个数据（上传病毒文件）
var option1,option2,option3,option5,option6;

  // 实例化对象
  var myChart1 = echarts.init(document.querySelector(".bar .chart"));
  // 指定配置和数据
  option1 = {
    color: ["#2f89cf"],
    tooltip: {
      trigger: "axis",//触发方式
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: "shadow" // 默认为直线，可选为：'line' | 'shadow'
      }
    },
    /*toolbox:{
      feature:{
        saveAsImage:{}
      }
    },*/
    //grid控制图表的大小
    grid: {
      left: "0%",
      top: "10px",
      right: "0%",
      bottom: "4%",
      containLabel: true
    },
    //设置x轴的相关配置
    xAxis: [
      {
        type: "category",
        data: [
          "设备id号",
          "厂家信息",
          "维护记录",
          "人员信息",
          "配方信息",
        ],
        axisTick: {
          alignWithLabel: true
        },
        axisLabel: {//修改刻度标签
          textStyle: {
            color: "rgba(0,0,0)",
            fontSize: "12",
          }
        },
        axisLine: {
          show: false
        }
      }
    ],
    yAxis: [
      {
        type: "value",
        axisLabel: {
          textStyle: {
            color: "rgba(0,0,0)",
            fontSize: "15"
          }
        },
        axisLine: {
          lineStyle: {
            color: "rgba(0,0,0)"
            // width: 1,
            // type: "solid"
          }
        },
        splitLine: {
          lineStyle: {
            color: "rgba(0,0,0)"
          }
        }
      }
    ],
    //系列列表，决定显示那种类型的列表
    series: [
      {
        name: "出现次数",
        type: "bar",
        barWidth: "35%",
        data: [ul1[0],ul1[1],ul1[2],ul1[3],ul1[4]],
        itemStyle: {
          barBorderRadius: 5
        }
      }
    ]
  };

  // 把配置给实例对象
  myChart1.setOption(option1);
  window.addEventListener("resize", function() {
    myChart1.resize();
  });
 
  
  

    
  


// 折线图定制

  // 基于准备好的dom，初始化echarts实例
  var myChart2 = echarts.init(document.querySelector(".line .chart"));

  // (1)准备数据
  var data = {
    year: [
      [ml1_1[0],ml1_1[1],ml1_1[2],ml1_1[3],ml1_1[4],ml1_1[5],ml1_1[6],
      ml1_1[7],ml1_1[8],ml1_1[9],ml1_1[10],ml1_1[11]],
      [ml1_2[0],ml1_2[1],ml1_2[2],ml1_2[3],ml1_2[4],ml1_2[5],
      ml1_2[6],ml1_2[7],ml1_2[8],ml1_2[9],ml1_2[10],ml1_2[11]]
    ]
  };

  // 2. 指定配置和数据
  option2 = {
    color: ["#00f2f1", "#ed3f35"],
    tooltip: {
      // 通过坐标轴来触发
      trigger: "axis"
    },
    legend: {
      // 距离容器10%
      right: "10%",
      // 修饰图例文字的颜色
      textStyle: {
        color: "#000",
        fontWeight:"bolder",
        fontSize:"13.5"
      }
      // 如果series 里面设置了name，此时图例组件的data可以省略
      // data: ["邮件营销", "联盟广告"]
    },
    grid: {
      top: "20%",
      left: "3%",
      right: "4%",
      bottom: "3%",
      show: true,
      borderColor: "#000",
      containLabel: true
    },

    xAxis: {
      type: "category",
      boundaryGap: false,
      data: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月"
      ],
      // 去除刻度
      axisTick: {
        show: false
      },
      // 修饰刻度标签的颜色
      axisLabel: {
        color: "#000",
        fontSize:15
      },
      // 去除x坐标轴的颜色
      axisLine: {
        show: false
      }
    },
    yAxis: {
      type: "value",
      // 去除刻度
      axisTick: {
        show: false
      },
      // 修饰刻度标签的颜色
      axisLabel: {
        color: "#000",
        fontSize:14.5
      },
      // 修改y轴分割线的颜色
      splitLine: {
        lineStyle: {
          color: "#000"
        }
      }
    },
    series: [
      {
        name: "直接注入式攻击",
        type: "line",
        stack: "总量",
        // 是否让线条圆滑显示
        smooth: true,
        data: data.year[0]
      },
      {
        name: "间接注入式攻击",
        type: "line",
        stack: "总量",
        smooth: true,
        data: data.year[1]
      }
    ]
  };
  // 3. 把配置和数据给实例对象
  myChart2.setOption(option2);

  // 重新把配置好的新数据给实例对象
  myChart2.setOption(option2);
  window.addEventListener("resize", function() {
    myChart2.resize();
  });








// 饼形图定制
// 折线图定制

  // 基于准备好的dom，初始化echarts实例
  var myChart3 = echarts.init(document.querySelector(".pie .chart"));

  option3 = {
    tooltip: {
      trigger: "item",
      formatter: "{a} <br/>{b}: {c} ({d}%)",
      position: function(p) {
        //其中p为当前鼠标的位置
        return [p[0] + 10, p[1] - 10];
      }
    },
    legend: {
      top: "90%",
      itemWidth: 10,
      itemHeight: 10,
      data: ["0岁以下", "20-29岁", "30-39岁", "40-49岁", "50岁以上"],
      textStyle: {
        color: "rgba(0,0,0)",
        fontSize: "11.5",
        fontWeight:"bolder"
      }
    },
    series: [
      {
        name: "年龄分布",
        type: "pie",
        center: ["50%", "42%"],
        radius: ["40%", "60%"],
        color: [
          "#065aab",
          "#066eab",
          "#0682ab",
          "#0696ab",
          "#06a0ab",
          "#06b4ab",
          "#06c8ab",
          "#06dcab",
          "#06f0ab"
        ],
        label: { show: false },
        labelLine: { show: false },
        data: [
          { value: 0.5, name: "0岁以下" },
          { value: 6, name: "20-29岁" },
          { value: 2, name: "30-39岁" },
          { value: 1, name: "40-49岁" },
          { value: 0.5, name: "50岁以上" }
        ]
      }
    ]
  };

  // 使用刚指定的配置项和数据显示图表。
  myChart3.setOption(option3);
  window.addEventListener("resize", function() {
    myChart3.resize();
  });


// 学习进度柱状图模块

  // 基于准备好的dom，初始化echarts实例
  var myChart5 = echarts.init(document.querySelector(".bar1 .chart"));

  var data = [ur1[0],ur1[1],ur1[2],ur1[3],ur1[4]];
  var titlename = ["盗用cookie", "xss编码绕过", "DDoS攻击", "植入Flash", "原型链污染"];
  var valdata = [702, 350, 610, 793, 664];
  var myColor = ["#1089E7", "#F57474", "#56D0E3", "#F8B448", "#8B78F6"];
  option5 = {
    //图标位置
    grid: {
      top: "10%",
      left: "23%",
      bottom: "10%",
      right:"0",
    },
    xAxis: {
      show: false
    },
    yAxis: [
      {
        show: true,
        data: titlename,
        inverse: true,
        axisLine: {
          show: false
        },
        splitLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: "#000",
          fontSize:"13.9",
          rich: {
            lg: {
              backgroundColor: "#339911",
              color: "#000",
              borderRadius: 15,
              // padding: 5,
              align: "center",
              width: 15,
              height: 15
            }
          }
        }
      },
      {
        show: true,
        inverse: true,
        data: valdata,
        axisLabel: {
          textStyle: {
            fontSize: 12,
            color: "#fff"
          }
        }
      }
    ],
    series: [
      {
        name: "条",
        type: "bar",
        yAxisIndex: 0,
        data: data,
        barCategoryGap: 50,
        barWidth: 10,
        itemStyle: {
          normal: {
            barBorderRadius: 20,
            color: function(params) {
              var num = myColor.length;
              return myColor[params.dataIndex % num];
            }
          }
        },
        label: {
          normal: {
            show: true,
            position: "inside",
            formatter: "{c}%"
          }
        }
      },
      {
        name: "框",
        type: "bar",
        yAxisIndex: 1,
        barCategoryGap: 50,
        data: [100, 100, 100, 100, 100],
        barWidth: 15,
        itemStyle: {
          normal: {
            color: "none",
            borderColor: "#000",
            borderWidth: 3,
            barBorderRadius: 15
          }
        }
      }
    ]
  };

  // 使用刚指定的配置项和数据显示图表。
  myChart5.setOption(option5);
  window.addEventListener("resize", function() {
    myChart5.resize();
  });

// 折线图 优秀作品

  // 基于准备好的dom，初始化echarts实例
  var myChart6 = echarts.init(document.querySelector(".line1 .chart"));

  option6 = {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        lineStyle: {
          color: "#000"
        }
      }
    },
    legend: {
      top: "0%",
      textStyle: {
        color: "rgba(0,0,0)",
        fontSize: "13.5",
        fontWeight:"bolder"
      }
    },
    grid: {
      left: "10",
      top: "30",
      right: "10",
      bottom: "10",
      containLabel: true
    },

    xAxis: [
      {
        type: "category",
        boundaryGap: false,
        axisLabel: {
          textStyle: {
            color: "rgba(0,0,0)",
            fontSize: 15
          }
        },
        axisLine: {
          lineStyle: {
            color: "rgba(0,0,0)"
          }
        },

        data: ["3","6","9","12","15","18","21","24","27","30"]
      },
      {
        axisPointer: { show: false },
        axisLine: { show: false },
        position: "bottom",
        offset: 20
      }
    ],

    yAxis: [
      {
        type: "value",
        axisTick: { show: false },
        axisLine: {
          lineStyle: {
            color: "rgba(0,0,0)"
          }
        },
        axisLabel: {
          textStyle: {
            color: "rgba(0,0,0)",
            fontSize: 15
          }
        },

        splitLine: {
          lineStyle: {
            color: "rgba(0,0,0)"
          }
        }
      }
    ],
    series: [
      {
        name: "注入WebShell",
        type: "line",
        smooth: true,
        symbol: "circle",
        symbolSize: 5,
        showSymbol: false,
        lineStyle: {
          normal: {
            color: "#0184d5",
            width: 2
          }
        },
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                {
                  offset: 0,
                  color: "rgba(1, 132, 213, 0.4)"
                },
                {
                  offset: 0.8,
                  color: "rgba(1, 132, 213, 0.1)"
                }
              ],
              false
            ),
            shadowColor: "rgba(0, 0, 0, 0.1)"
          }
        },
        itemStyle: {
          normal: {
            color: "#0184d5",
            borderColor: "rgba(221, 220, 107, .1)",
            borderWidth: 12
          }
        },
        data: [
          mr1_1[0],
          mr1_1[1],
          mr1_1[2],
          mr1_1[3],
          mr1_1[4],
          mr1_1[5],
          mr1_1[6],
          mr1_1[7],
          mr1_1[8],
          mr1_1[9],
        ]
      },
      {
        name: "上传病毒文件",
        type: "line",
        smooth: true,
        symbol: "circle",
        symbolSize: 5,
        showSymbol: false,
        lineStyle: {
          normal: {
            color: "#00d887",
            width: 2
          }
        },
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                {
                  offset: 0,
                  color: "rgba(0, 216, 135, 0.4)"
                },
                {
                  offset: 0.8,
                  color: "rgba(0, 216, 135, 0.1)"
                }
              ],
              false
            ),
            shadowColor: "rgba(0, 0, 0, 0.1)"
          }
        },
        itemStyle: {
          normal: {
            color: "#00d887",
            borderColor: "rgba(221, 220, 107, .1)",
            borderWidth: 12
          }
        },
        data: [
          mr1_2[0],
          mr1_2[1],
          mr1_2[2],
          mr1_2[3],
          mr1_2[4],
          mr1_2[5],
          mr1_2[6],
          mr1_2[7],
          mr1_2[8],
          mr1_2[9],
        ]
      }
    ]
  };

  // 使用刚指定的配置项和数据显示图表。
  myChart6.setOption(option6);
  window.addEventListener("resize", function() {
    myChart6.resize();
  });
  














//------------ajax在这里写了，分开写出了问题-------------------
//只要返回的data是个二维数组
var dataAll,dataAll_2,dataAll_5,dataAll_6;
$('#input').click(function () {//数据集导入按钮
  $.ajax({
      //url
      url: 'http://127.0.0.1:9000/input',
      //参数
      data: {type:'导入' }, //返回的数据是要导入的数据
      //json
      dataType:"json",//预期返回的数据类型，如果是json格式，
                     //在接受返回值时会自动封装成json对象
      //请求类型
      type: 'POST',
      //成功的回调
      success: function (data) {//需要返回二维数组，具体返回什么，可以对应前端的图表，
                                //都是计数的数据，注意左下的图表不用返回数据
        for(var i=0;i<data[0].length;i++){//后端返回5个数据，对应data[0][i]，对应左上的图表
            ul1[i]=data[0][i];
        };
        for(var i=0;i<data[1].length;i++){//后端返回12个数据，一行12个,，对应data[1][i]
                                          //和data[2][i]，对应左中的图表
          ml1_1[i]=data[1][i];
          ml1_2[i]=data[2][i];
        };
        for(var i=0;i<data[3].length;i++){//后端返回5个数据,返回data[3][i]，对应右上的图表
          ur1[i]=data[3][i];
        };
        for(var i=0;i<data[4].length;i++){//后端返回5个数据,对应data[4][i]和data[5][i]，
                                         //对应右中的图表
          mr1_1[i]=data[4][i];
          mr1_2[i]=data[5][i];
        };
        myChart1.setOption({
          series:{
            data:[ul1[0],ul1[1],ul1[2],ul1[3],ul1[4]],
          }
        })//当点击导入按钮时，给图表重新赋值，来动态显示
        myChart2.setOption({
          series:[
            {
              data: [ml1_1[0],ml1_1[1],ml1_1[2],ml1_1[3],ml1_1[4],ml1_1[5],ml1_1[6],
              ml1_1[7],ml1_1[8],ml1_1[9],ml1_1[10],ml1_1[11]]
            },
            {
              data:[ml1_2[0],ml1_2[1],ml1_2[2],ml1_2[3],ml1_2[4],ml1_2[5],
              ml1_2[6],ml1_2[7],ml1_2[8],ml1_2[9],ml1_2[10],ml1_2[11]]
            }
          ]
        });
        myChart5.setOption({
          series:{
            data:[ur1[0],ur1[1],ur1[2],ur1[3],ur1[4]],
          }
        });
        myChart6.setOption({
          series:[
            {
              data: [mr1_1[0],
                      mr1_1[1],
                      mr1_1[2],
                      mr1_1[3],
                      mr1_1[4],
                      mr1_1[5],
                      mr1_1[6],
                      mr1_1[7],
                      mr1_1[8],
                      mr1_1[9]],
            },
            {
              data:[
                      mr1_2[0],
                      mr1_2[1],
                      mr1_2[2],
                      mr1_2[3],
                      mr1_2[4],
                      mr1_2[5],
                      mr1_2[6],
                      mr1_2[7],
                      mr1_2[8],
                      mr1_2[9],
              ] 
            }]
          
        });
        dataAll_1 = [//把清洗前的数据保存下来
          { year: "清洗前", data: [ul1[0],ul1[1],ul1[2],ul1[3],ul1[4]] },
          {year: "清洗后", data: [ul2[0],ul2[1],ul2[2],ul2[3],ul2[4]]}
        ];
        dataAll_2 = [//把清洗前的数据保存下来
          { year: "清洗前", data1: [ml1_1[0],ml1_1[1],ml1_1[2],ml1_1[3],ml1_1[4],ml1_1[5],ml1_1[6],
                                    ml1_1[7],ml1_1[8],ml1_1[9],ml1_1[10],ml1_1[11]],
                            data2:[ml1_2[0],ml1_2[1],ml1_2[2],ml1_2[3],ml1_2[4],ml1_2[5],
                                    ml1_2[6],ml1_2[7],ml1_2[8],ml1_2[9],ml1_2[10],ml1_2[11]]
          },
          { year: "清洗后", data1: [ml2_1[0],ml2_1[1],ml2_1[2],ml2_1[3],ml2_1[4],ml2_1[5],ml2_1[6],
                                    ml2_1[7],ml2_1[8],ml2_1[9],ml2_1[10],ml2_1[11]],
                            data2:[ml2_2[0],ml2_2[1],ml2_2[2],ml2_2[3],ml2_2[4],ml2_2[5],ml2_2[6],
                                    ml2_2[7],ml2_2[8],ml2_2[9],ml2_2[10],ml2_2[11]]
          }
        ];
        dataAll_5 = [
          { year: "清洗前", data: [ur1[0],ur1[1],ur1[2],ur1[3],ur1[4]] },
          { year: "清洗后", data: [ur2[0],ur2[1],ur2[2],ur2[3],ur2[4]]}
        ];
        dataAll_6 = [
          { year: "清洗前", data1: [mr1_1[0],
                                    mr1_1[1],
                                    mr1_1[2],
                                    mr1_1[3],
                                    mr1_1[4],
                                    mr1_1[5],
                                    mr1_1[6],
                                    mr1_1[7],
                                    mr1_1[8],
                                    mr1_1[9]],
          data2:[
            mr1_2[0],
                mr1_2[1],
                mr1_2[2],
                mr1_2[3],
                mr1_2[4],
                mr1_2[5],
                mr1_2[6],
                mr1_2[7],
                mr1_2[8],
                mr1_2[9],
          ]},
          { year: "清洗后", data1: [
            mr2_1[0],
            mr2_1[1],
            mr2_1[2],
            mr2_1[3],
            mr2_1[4],
            mr2_1[5],
            mr2_1[6],
            mr2_1[7],
            mr2_1[8],
            mr2_1[9]
          ],data2:[
            mr2_2[0],
            mr2_2[1],
            mr2_2[2],
            mr2_2[3],
            mr2_2[4],
            mr2_2[5],
            mr2_2[6],
            mr2_2[7],
            mr2_2[8],
            mr2_2[9]
          ]}
        ];
      },
      //错误处理
      error: function(XMLHttpRequest, textStatus, errorThrown) {
          alert('网络连接异常');
          console.log(XMLHttpRequest.readystate);
          console.log(XMLHttpRequest.status);
          console.log(textStatus);
      },
  });
});
 

$('#clean').click(function () {//数据集清洗按钮
  $.ajax({
      //url
      url: 'http://127.0.0.1:9000/clean',
      //参数
      data: {type:'清洗' },//用清洗接口处理
      //json
      dataType:"json",//预期返回的数据类型，如果是json格式，
                     //在接受返回值时会自动封装成json对象
      //请求类型
      type: 'POST',
      //成功的回调
      success: function (data) {
        for(var i=0;i<data[0].length;i++){//后端返回5个数据，对应data[0][i]，对应左上的图表
          ul2[i]=data[0][i];
      };
      for(var i=0;i<data[1].length;i++){//后端返回12个数据，一行12个,，对应data[1][i]
                                        //和data[2][i]，对应左中的图表
        ml2_1[i]=data[1][i];
        ml2_2[i]=data[2][i];
      };
      for(var i=0;i<data[3].length;i++){//后端返回5个数据,返回data[3][i]，对应右上的图表
        ur2[i]=data[3][i];
      };
      for(var i=0;i<data[4].length;i++){//后端返回5个数据,对应data[4][i]和data[5][i]，
                                       //对应右中的图表
        mr2_1[i]=data[4][i];
        mr2_2[i]=data[5][i];
      };
        
        myChart1.setOption({
          series:{
            data:[ul2[0],ul2[1],ul2[2],ul2[3],ul2[4]],
          }
        });

        myChart2.setOption({
          series:[
            {
              data: [ml2_1[0],ml2_1[1],ml2_1[2],ml2_1[3],ml2_1[4],ml2_1[5],ml2_1[6],
              ml2_1[7],ml2_1[8],ml2_1[9],ml2_1[10],ml2_1[11]]
            },
            {
              data:[ml2_2[0],ml2_2[1],ml2_2[2],ml2_2[3],ml2_2[4],ml2_2[5],
              ml2_2[6],ml2_2[7],ml2_2[8],ml2_2[9],ml2_2[10],ml2_2[11]]
            }
          ]
        });
        myChart5.setOption({
          series:{
            data:[ur2[0],ur2[1],ur2[2],ur2[3],ur2[4]],
          }
        });
        myChart6.setOption({
          series:[
            {
              data: [mr2_1[0],
                      mr2_1[1],
                      mr2_1[2],
                      mr2_1[3],
                      mr2_1[4],
                      mr2_1[5],
                      mr2_1[6],
                      mr2_1[7],
                      mr2_1[8],
                      mr2_1[9]],
            },
            {
              data:[
                      mr2_2[0],
                      mr2_2[1],
                      mr2_2[2],
                      mr2_2[3],
                      mr2_2[4],
                      mr2_2[5],
                      mr2_2[6],
                      mr2_2[7],
                      mr2_2[8],
                      mr2_2[9],
              ] 
            }]
          
        });
        dataAll_1= [//把清洗后的数据保存下来
          { year: "清洗前", data: [ul1[0],ul1[1],ul1[2],ul1[3],ul1[4]] },
        { year: "清洗后", data: [ul2[0],ul2[1],ul2[2],ul2[3],ul2[4]] },
        ];
        dataAll_2 = [//把清洗前的数据保存下来
          { year: "清洗前", data1: [ml1_1[0],ml1_1[1],ml1_1[2],ml1_1[3],ml1_1[4],ml1_1[5],ml1_1[6],
                                    ml1_1[7],ml1_1[8],ml1_1[9],ml1_1[10],ml1_1[11]],
                            data2:[ml1_2[0],ml1_2[1],ml1_2[2],ml1_2[3],ml1_2[4],ml1_2[5],
                                    ml1_2[6],ml1_2[7],ml1_2[8],ml1_2[9],ml1_2[10],ml1_2[11]]
          },
          { year: "清洗后", data1: [ml2_1[0],ml2_1[1],ml2_1[2],ml2_1[3],ml2_1[4],ml2_1[5],ml2_1[6],
                                    ml2_1[7],ml2_1[8],ml2_1[9],ml2_1[10],ml2_1[11]],
                            data2:[ml2_2[0],ml2_2[1],ml2_2[2],ml2_2[3],ml2_2[4],ml2_2[5],ml2_2[6],
                                    ml2_2[7],ml2_2[8],ml2_2[9],ml2_2[10],ml2_2[11]]
          }
        ];
        dataAll_5 = [
          { year: "清洗前", data: [ur1[0],ur1[1],ur1[2],ur1[3],ur1[4]] },
          { year: "清洗后", data: [ur2[0],ur2[1],ur2[2],ur2[3],ur2[4]]}
        ];
        dataAll_6 = [
          { year: "清洗前", data1: [mr1_1[0],
                                    mr1_1[1],
                                    mr1_1[2],
                                    mr1_1[3],
                                    mr1_1[4],
                                    mr1_1[5],
                                    mr1_1[6],
                                    mr1_1[7],
                                    mr1_1[8],
                                    mr1_1[9]],
          data2:[
            mr1_2[0],
                mr1_2[1],
                mr1_2[2],
                mr1_2[3],
                mr1_2[4],
                mr1_2[5],
                mr1_2[6],
                mr1_2[7],
                mr1_2[8],
                mr1_2[9],
          ]},
          { year: "清洗后", data1: [
            mr2_1[0],
            mr2_1[1],
            mr2_1[2],
            mr2_1[3],
            mr2_1[4],
            mr2_1[5],
            mr2_1[6],
            mr2_1[7],
            mr2_1[8],
            mr2_1[9]
          ],data2:[
            mr2_2[0],
            mr2_2[1],
            mr2_2[2],
            mr2_2[3],
            mr2_2[4],
            mr2_2[5],
            mr2_2[6],
            mr2_2[7],
            mr2_2[8],
            mr2_2[9]
          ]}
        ];
      },
      //错误处理
      error: function(XMLHttpRequest, textStatus, errorThrown) {
          alert('网络连接异常');
          console.log(XMLHttpRequest.readystate);
          console.log(XMLHttpRequest.status);
          console.log(textStatus);
      },
  });
});

//-----------------------------------------------
// 数据变化，重新给图表赋值,清洗前和清洗后按钮
$(".bar h2 ").on("click", "a", function() {
  option1.series[0].data = dataAll_1[$(this).index()].data;
  myChart1.setOption(option1);
});

$(".line h2 ").on("click", "a", function() {
  option2.series[0].data = dataAll_2[$(this).index()].data1;
  option2.series[1].data = dataAll_2[$(this).index()].data2;
  myChart2.setOption(option2);
});

$(".bar1 h2 ").on("click", "a", function() {
  option5.series[0].data = dataAll_5[$(this).index()].data;
  myChart5.setOption(option5);
});

$(".line1 h2 ").on("click", "a", function() {
  option6.series[0].data = dataAll_6[$(this).index()].data1;
  option6.series[1].data = dataAll_6[$(this).index()].data2;
  myChart6.setOption(option6);
});


//详情的跳转
var ul=document.getElementById('ul');
ul.onclick=function(){
  window.open("detail-ul.html","_blank");
}

var ml=document.getElementById('ml');
ml.onclick=function(){
  window.open("detail-ml.html","_blank");
} 
    
var ur=document.getElementById('ur');
ur.onclick=function(){
  window.open("detail-ur.html","_blank");
} 

var mr=document.getElementById('mr');
mr.onclick=function(){
  window.open("detail-mr.html","_blank");
} 







