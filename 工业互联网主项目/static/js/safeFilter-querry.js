let str = "";
//定义一个数组，指直接在数组中定义元素，以后学完Ajax就能在服务器中请求数据，这里只是练习
let arr = ["php一句话木马", "一句话木马", "木马1", "木马", "木马2","xss攻击", "ddos攻击", "sql", "数据库", "mysql", "漏洞"];

// 当在输入框中按下键的时候，显示扩展的词
var val = document.querySelector(".search-txt");
var show = document.querySelector(".show");
val.onkeyup = function() {
    // 每次获取时先清空里面原有的，否则会重复
    str = "",arr1=[];
    show.style.display = "block";
    // 获取里面的数据
    var value = val.value.trim();
    // 匹配arr中的每一项
    arr.forEach((item) => {
        // 如果里面没有能匹配的字符就隐藏show页面，否则会有边框
        if (value.length == 0) {
            return show.style.display = "none"
        }
        let res = item.indexOf(value);
        if (res != -1) {
            if(item=="木马"||item=="php一句话木马"||item=="一句话木马"||item=="木马1"||item=="木马2")
                str +="<a href='https://blog.csdn.net/Elite__zhb/article/details/130157882' target='blank'>" +item + "</a>"+"<br>";
            else if(item=="xss攻击")
                str +="<a href='https://blog.csdn.net/m0_52244931/article/details/127475175' target='blank'>" +item + "</a>"+"<br>";
            else
                str +="<a href='#'>" +item + "</a>"+"<br>";
        }
    })
    show.innerHTML = str;
}
    // 判断如果里面没有数值，直接隐藏show
var btn=document.querySelector('.search-btn');
btn.onclick=function(){
    if(val.value=="木马"||val.value=="php一句话木马"||val.value=="一句话木马"||val.value=="木马1"||val.value=="木马2")
        location.href='https://blog.csdn.net/Elite__zhb/article/details/130157882';
    if(val.value=='xss')
        location.href='https://blog.csdn.net/m0_52244931/article/details/127475175';
}
    