var ul1=[0,0,0,0,0];
var ul2=[0,0,0,0,0];
var option1 = {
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
          "电话号码",
          "不文明语",
          "反动言论",
          "色情言论",
          "个人信息",
        ],
        axisTick: {
          alignWithLabel: true
        },
        axisLabel: {//修改刻度标签
          textStyle: {
            color: "rgba(0,0,0)",
            fontSize: "17",
            fontWeight:"bolder"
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
            fontSize: "17",
            fontWeight:"bolder"
          }
        },
        axisLine: {
          lineStyle: {
            color: "rgba(255,255,255,.1)"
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

var myChart1 = echarts.init(document.querySelector(".div-before"));
      myChart1.setOption(option1);
      window.addEventListener("resize", function() {
      myChart1.resize();
});

var myChart1_1 = echarts.init(document.querySelector(".div-after"));
      myChart1_1.setOption(option1);
      window.addEventListener("resize", function() {
      myChart1_1.resize();
});

$('#before').click(function () {//导入清洗前数据的按钮
  $.ajax({
      //url
      url: 'http://127.0.0.1:9000/clear-ul-before',
      //参数
      data: {type:'清洗' },//用清洗接口处理
      //json
      dataType:"json",//预期返回的数据类型，如果是json格式，
                     //在接受返回值时会自动封装成json对象
      //请求类型
      type: 'POST',
      //成功的回调
      success: function (data) {//需要返回一维数组，具体返回什么，可以对应前端的图表，
        //var data=JSON.parse(data.respData[0].data)[3];
        //console.log(data);
        for(var i=0;i<data.length;i++){//后端返回5个数据，对应data[i]，对应左上的图表
            ul1[i]=data[i];
        };
        myChart1.setOption({
          series:{
            data:[ul1[0],ul1[1],ul1[2],ul1[3],ul1[4]],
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
      url: 'http://127.0.0.1:9000/clear-ul-after',
      //参数
      data: {type:'清洗' },//用清洗接口处理
      //json
      dataType:"json",//预期返回的数据类型，如果是json格式，
                     //在接受返回值时会自动封装成json对象
      //请求类型
      type: 'POST',
      //成功的回调
      success: function (data) {//需要返回一维数组，具体返回什么，可以对应前端的图表，
        //var data=JSON.parse(data.respData[0].data)[0];
        //console.log(data);
        for(var i=0;i<data.length;i++){//后端返回5个数据，对应data[i]，对应左上的图表
            ul2[i]=data[i];
        };
        myChart1_1.setOption({
          series:{
            data:[ul2[0],ul2[1],ul2[2],ul2[3],ul2[4]],
          }
        })//当点击导入按钮时，给图表重新赋值，来动态显示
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