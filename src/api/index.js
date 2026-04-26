// 包含n个接口请求函数的模块

//
import ajax from "./ajax";

// 1、根据经纬度获取位置详情
export function getLocationDetail(latitude, longitude) {
  return ajax({
    url: `/position/${latitude},${longitude}`,
  });
}

// 2、获取食品分类列表
export const getFoodList = () => ajax({ url: "/index_category" });

// 3、根据经纬度获取商铺列表
export const getShopList = (latitude, longitude) =>
  ajax({
    url: `/shops?latitude=${latitude}&longitude=${longitude}`,
  });

// 4、根据经纬度和关键字搜索商铺列表
export const searchShopList = (geohash, keyword) =>
  ajax({
    url: `/search_shops?keyword=${keyword}&geohash=${geohash}`,
  });

// 5、获取一次性验证码
export const getCode = () => ajax({ url: "/captcha" });

// 6、用户名密码登陆
export const login = (name, pwd, captcha) => {
  return ajax({
    url: "/login_pwd",
    method: "POST",
    data: {
      name,
      pwd,
      captcha,
    },
  });
};
// 7、发送短信验证码
export const sendCode = (phone) => ajax({ url: `/sendcode?phone=${phone}` });
// 8、手机号验证码登陆
export const loginByCode = (phone, code) =>
  ajax({
    url: "/login_sms",
    method: "POST",
    data: {
      phone,
      code,
    },
  });
// 9、根据会话获取用户信息
export const getUserInfo = () => ajax({ url: "/userinfo" });
// 10、用户登出
export const logout = () => ajax({ url: "/logout" });
