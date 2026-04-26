// ajax请求函数模块
// 返回值是 Promise 对象(异步返回的数据是: response.data)
import axios from "axios";

// ajax请求函数 - 请求参数: 请求地址, 请求数据, 请求方法
export default function ajax(url = "", data = {}, type = "GET") {
  return new Promise(function (resolve, reject) {
    // 执行异步ajax请求
    // 失败调用 reject 函数, 传递错误信息
    let promise;
    if (type === "GET") {
      // 准备 url query 参数数据
      let dataStr = ""; //数据拼接字符串
      Object.keys(data).forEach((key) => {
        dataStr += key + "=" + data[key] + "&";
      });
      if (dataStr !== "") {
        dataStr = dataStr.substring(0, dataStr.lastIndexOf("&"));
        url = url + "?" + dataStr;
      }
      // 发送 get 请求
      promise = axios.get(url);
    } else {
      // 发送 post 请求
      promise = axios.post(url, data);
    }
    promise
      .then((response) => {
        // 成功调用 resolve 函数, 传递请求结果
        resolve(response.data);
      })
      .catch((error) => {
        // 失败调用 reject 函数, 传递错误信息
        reject(error);
      });
  });
}
