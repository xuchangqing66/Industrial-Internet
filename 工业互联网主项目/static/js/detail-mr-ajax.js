var mr1_1=[0,0,0,0,0,0,0,0,0,0],
mr1_2=[0,0,0,0,0,0,0,0,0,0];


var mr2_1=[0,0,0,0,0,0,0,0,0,0],
mr2_2=[0,0,0,0,0,0,0,0,0,0];
var option6 = {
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
        fontSize: "23",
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
            fontSize: "17",
            fontWeight:"bolder"
          }
        },
        axisLine: {
          lineStyle: {
            color: "rgba(0,0,0)",
            fontWeight:"bolder"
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
            color: "rgba(255,255,255,.1)"
          }
        },
        axisLabel: {
          textStyle: {
            color: "rgba(0,0,0)",
            fontSize: "17",
            fontWeight:"bolder"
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

var myChart6 = echarts.init(document.querySelector(".div-before"));
myChart6.setOption(option6);
window.addEventListener("resize", function() {
    myChart6.resize();
});

var myChart6_1 = echarts.init(document.querySelector(".div-after"));
myChart6_1.setOption(option6);
window.addEventListener("resize", function() {
    myChart6_1.resize();
});

$('#before').click(function () {//导入清洗前数据的按钮
    $.ajax({
        //url
        url: 'http://127.0.0.1:9000/clear-mr-before',
        //json
        dataType:"json",//预期返回的数据类型，如果是json格式，
                       //在接受返回值时会自动封装成json对象
        //请求类型
        type: 'POST',
        //成功的回调
        success: function (data) {//需要返回二维数组，具体返回什么，可以对应前端的图表
            for(var i=0;i<data[0].length;i++){ //后端数组每行返回10个数据，对应data[0][i],data[1][i]       
                mr1_1[i]=data[0][i]; //对应右中的图表
                mr1_2[i]=data[1][i];
            };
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
        url: 'http://127.0.0.1:9000/clear-mr-after',
        //json
        dataType:"json",//预期返回的数据类型，如果是json格式，
                       //在接受返回值时会自动封装成json对象
        //请求类型
        type: 'POST',
        //成功的回调
        success: function (data) {//需要返回二维数组，具体返回什么，可以对应前端的图表
            for(var i=0;i<data[0].length;i++){ //后端数组每行返回10个数据，对应data[0][i],data[1][i]                    
                mr2_1[i]=data[0][i]; //对应右中的图表
                mr2_2[i]=data[1][i];
            };
            myChart6_1.setOption({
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