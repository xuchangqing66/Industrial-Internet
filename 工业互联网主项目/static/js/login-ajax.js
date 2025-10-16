$('.btn').click(function () {
    if ($('#username').val().length < 3) {
        return alert('用户名不能为空或长度不能小于3');
    }
    if ($('#password').val().length < 6) {
        return alert('密码不能为空或长度不能小于6');
    }
    $.ajax({
        //url
        url: 'http://127.0.0.1:9000/login',
        //参数
        data: { username: $('#username').val(), password: $('#password').val() },
        //json
        dataType:"json",//预期返回的数据类型，如果是json格式，
                       //在接受返回值时会自动封装成json对象
        //请求类型
        type: 'POST',
        //成功的回调
        success: function (data) {
            if(data.respResult === '1'){
                alert('登录成功');
                location.href = '../index.html';
            }else 
                alert('登录失败，账号密码有误，请重新输入！');
        },
        //错误处理
        error: function(XMLHttpRequest, textStatus, errorThrown) {
            alert('登录失败，网络连接异常');
            console.log(XMLHttpRequest.readyState);
            console.log(XMLHttpRequest.status);
            console.log(textStatus);
        },
    });
    // 阻止表单的默认提交行为（如果这是一个表单提交按钮）
    return false;
});
