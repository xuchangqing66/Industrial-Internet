var ml1_1=[0,0,0,0,0,0,0,0,0,0,0,0],
ml1_2=[0,0,0,0,0,0,0,0,0,0,0,0];


var ml2_1=[0,0,0,0,0,0,0,0,0,0,0,0],
ml2_2=[0,0,0,0,0,0,0,0,0,0,0,0];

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
      color: "rgba(0,0,0)",
      fontSize: "23",
      fontWeight:"bolder"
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
    borderColor: "#012f4a",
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
      color: "rgba(0,0,0)",
      fontSize: "17",
      fontWeight:"bolder"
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
      color: "rgba(0,0,0)",
      fontSize: "17",
      fontWeight:"bolder"
    },
    // 修改y轴分割线的颜色
    splitLine: {
      lineStyle: {
        color: "#012f4a"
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
      data: data.year[0],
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

var myChart2 = echarts.init(document.querySelector(".div-before"));
myChart2.setOption(option2);
window.addEventListener("resize", function() {
    myChart2.resize();
});

var myChart2_1 = echarts.init(document.querySelector(".div-after"));
myChart2_1.setOption(option2);
window.addEventListener("resize", function() {
    myChart2_1.resize();
});

$('#before').click(function () {//导入清洗前数据的按钮
  $.ajax({
      //url
      url: 'http://127.0.0.1:9000/clear-ml-before',
      //json
      dataType:"json",//预期返回的数据类型，如果是json格式，
                     //在接受返回值时会自动封装成json对象
      //请求类型
      type: 'POST',
      //成功的回调
      success: function (data) {//需要返回二维数组，具体返回什么，可以对应前端的图表
          for(var i=0;i<data[0].length;i++){//后端每行返回12个数据，对应data[0][i]
                                            //和data[1][i],对应左中的图表
              ml1_1[i]=data[0][i];
              ml1_2[i]=data[1][i];
          };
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
          })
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

$('#after').click(function () {//导入清洗后数据的按钮
  $.ajax({
      //url
      url: 'http://127.0.0.1:9000/clear-ml-after',
      //json
      dataType:"json",//预期返回的数据类型，如果是json格式，
                     //在接受返回值时会自动封装成json对象
      //请求类型
      type: 'POST',
      //成功的回调
      success: function (data) {//后端每行返回12个数据，对应data[0][i]
                                //和data[1][i],对应左中的图表
          for(var i=0;i<data[0].length;i++){
              ml2_1[i]=data[0][i];
              ml2_2[i]=data[1][i];
          };
          myChart2_1.setOption({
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
          })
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
  