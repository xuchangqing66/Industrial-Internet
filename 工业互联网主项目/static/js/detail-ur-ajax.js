var ur1 =[0,0,0,0,0],
ur2 =[0,0,0,0,0],
data = [ur1[0],ur1[1],ur1[2],ur1[3],ur1[4]];
var titlename = ["盗用cookie", "xss编码绕过", "DDoS攻击", "利用植入Flash", "原型链污染"],
valdata = [702, 350, 610, 666, 999],
myColor = ["#1089E7", "#F57474", "#56D0E3", "#F8B448", "#8B78F6"];
var option5 = {
    //图标位置
    grid: {
      top: "3%",
      left: "15%",
      bottom: "3%",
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
          fontSize: "17",
          fontWeight:"bolder",
          rich: {
            lg: {
              backgroundColor: "#339911",
              color: "#fff",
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
            fontSize: "17",
            color: "#000",
            fontWeight:"bolder"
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
        barWidth: 20,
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
            formatter: "{c}%",
          }
        }
      },
      {
        name: "框",
        type: "bar",
        yAxisIndex: 1,
        barCategoryGap: 50,
        data: [100, 100, 100, 100, 100],
        barWidth: 20,
        itemStyle: {
          normal: {
            color: "none",
            borderColor: "#000",
            borderWidth: 3,
            barBorderRadius: 15,
          }
        }
      }
    ]
  };

var myChart5 = echarts.init(document.querySelector(".div-before"));
myChart5.setOption(option5);
window.addEventListener("resize", function() {
    myChart5.resize();
});

var myChart5_1 = echarts.init(document.querySelector(".div-after"));
myChart5_1.setOption(option5);
window.addEventListener("resize", function() {
    myChart5_1.resize();
});

$('#before').click(function () {//导入清洗前数据的按钮
    $.ajax({
        //url
        url: 'http://127.0.0.1:9000/clear-ur-before',
        //json
        dataType:"json",//预期返回的数据类型，如果是json格式，
                       //在接受返回值时会自动封装成json对象
        //请求类型
        type: 'POST',
        //成功的回调
        success: function (data) {//需要返回一维数组，具体返回什么，可以对应前端的图表，
          for(var i=0;i<data.length;i++){//后端返回5个数据，对应data[i]，对应右上的图表
              ur1[i]=data[i];
          };
          myChart5.setOption({
            series:{
              data:[ur1[0],ur1[1],ur1[2],ur1[3],ur1[4]],
            }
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
        url: 'http://127.0.0.1:9000/clear-ur-after',
        //json
        dataType:"json",//预期返回的数据类型，如果是json格式，
                       //在接受返回值时会自动封装成json对象
        //请求类型
        type: 'POST',
        //成功的回调
        success: function (data) {//需要返回一维数组，具体返回什么，可以对应前端的图表
          for(var i=0;i<data.length;i++){//后端返回5个数据，对应data[i]，对应右上的图表
              ur2[i]=data[i];
          };
          myChart5_1.setOption({
            series:{
              data:[ur2[0],ur2[1],ur2[2],ur2[3],ur2[4]],
            }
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