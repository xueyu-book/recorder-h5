import Cookies from 'js-cookie';
import qs from 'qs';
import validator from '@/utils/validator';

// 时间常量
export const PER_MINUTE = 60 * 1000;
export const PER_HOUR = 60 * PER_MINUTE;
export const PER_DAY = 24 * PER_HOUR;

// 认证相关常量
export const TOKEN_NAME = 'XUEYU-api-token';
export const UID_NAME = 'XUEYU-UID';
export const UOPID_NAME = 'XUEYU-UOPENID';
export const RECORD_AUTH_NAME = 'XUEYURecordAuth';
export const REDIRECT_NAME = 'XUEYURedirect';

// 基础URL
export const BASE_URL = '';
export const HOME_URL = `${BASE_URL}/`;

/**
 * 驼峰转下划线
 * @param str
 * @returns {string}
 */
export function humpToUnderline(str) {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase();
}

/**
 * 下划线转驼峰
 * @param str
 */
export function underlineToHump(str) {
  return str.replace(/-(\w)/g, (all, letter) => letter.toUpperCase());
}

/**
 * 数字转中文
 */
export function numberToCh(num) {
  const chNumChar = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  return chNumChar[num];
}

/**
 * 首字母大写
 * @param word
 */
export function upperCaseFirst(word) {
  return word.replace(/^\S/, (letter) => letter.toUpperCase());
}

/**
 * 格式化手机，显示星号
 * @param mobile
 */
export function formatMobile(mobile) {
  return mobile.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
}

/**
 * 获取JS 日期对象
 * @param source
 * @returns {*}
 */
export function getJsDateObject(source) {
  let time = source;
  let date;
  if (typeof time === 'object') {
    date = time;
  } else {
    if ((`${time}`).length === 10) time = parseInt(time, 10) * 1000;
    date = new Date(time);
  }
  return date;
}

/**
 * 左部填充
 * @param string
 * @param ch
 * @param len
 * @returns {string}
 */
export function leftPad(string, ch = '', len = 2) {
  let str = `${string}`;
  const diff = len - str.length;
  if (diff > 0) {
    str = new Array(diff + 1).join(ch) + str;
  }
  return str;
}

/**
 * 解析时间
 * @param time
 * @param leftPadStr
 * @returns {{days: string, hours: string, minutes: string, seconds: string}}
 */
export function parseTime(time, leftPadStr = '0') {
  const days = leftPad(Math.floor(time / PER_DAY), leftPadStr);
  const hours = leftPad(Math.floor((time % PER_DAY) / PER_HOUR), leftPadStr);
  const minutes = leftPad(Math.floor((time / PER_MINUTE) % 60), leftPadStr);
  const seconds = leftPad(Math.floor((time % PER_MINUTE) / 1000), leftPadStr);
  return {
    days,
    hours,
    minutes,
    seconds,
  };
}

/**
 * 格式化时间
 * @param source
 * @param cFormat
 * @returns {*}
 */
export function formatTime(source, cFormat = 'yyyy-MM-dd HH:ii:ss') {
  if (arguments.length === 0) {
    return null;
  }
  const format = cFormat;
  const date = getJsDateObject(source);
  const formatObj = {
    y: date.getFullYear(),
    M: date.getMonth() + 1,
    d: date.getDate(),
    H: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay(),
  };
  return format.replace(/(y|M|d|H|i|s|a)+/g, (result, key) => {
    let value = formatObj[key];
    if (key === 'a') return ['日', '一', '二', '三', '四', '五', '六'][value];
    if (result.length > 0 && value < 10) {
      value = `0${value}`;
    }
    return value || 0;
  });
}

/**
 * 格式化消息时间
 * @param source
 * @returns {*}
 */
export function formatMessageTime(source) {
  if (arguments.length === 0) {
    return null;
  }
  const currentTime = new Date();
  if (formatTime(source, 'yyyy-MM-dd') === formatTime(currentTime, 'yyyy-MM-dd')) {
    return formatTime(source, 'HH:ii');
  }
  if (formatTime(source, 'yyyy') === formatTime(currentTime, 'yyyy')) {
    return formatTime(source, 'MM-dd');
  }
  return formatTime(source, 'yyyy-MM-dd');
}

/**
 * 时长转具体时间
 * @param string
 * @returns {number}
 */
export function durationToTime(string) {
  const duration = string.toString();
  if (duration.search(':') === -1) {
    return parseInt(duration, 10);
  }
  const array = duration.split(':');
  return (parseInt(array[0], 10) * 60) + parseInt(array[1], 10);
}

/**
 * 具体时间转时长
 * @param number
 * @returns {string}
 */
export function timeToDuration(number) {
  if (number == null) {
    return '00:00';
  }
  let time = number;
  if (typeof time === 'string') {
    time = parseInt(number, 10);
  }
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${leftPad(minutes, '0')}:${leftPad(seconds, '0')}`;
}

/**
 * url encode
 * @param url
 * @returns {string}
 */
export function encodeUrl(url) {
  return encodeURIComponent(url.toString());
}

/**
 * url decode
 * @param url
 * @returns {string}
 */
export function decodeUrl(url) {
  return decodeURIComponent(url.toString());
}

/**
 * 解析query
 * @param str
 * @returns {{}}
 */
export function parseQuery(str) {
  const search = str.split('?');
  const query = search.length > 1 ? search[1] : '';
  return qs.parse(query);
}

/**
 * 生成query 参数
 * @param options
 * @returns {string}
 */
export function generateQuery(options) {
  const query = [];
  Object.keys(options).forEach((key) => {
    if (options[key] != null) {
      query.push(`${key}=${encodeUrl(options[key])}`);
    }
  });
  return query.join('&');
}

/**
 * 获取解析后的query
 * @param options
 * @returns {{}}
 */
export function getQuery(options) {
  const obj = {};
  Object.keys(options).forEach((key) => {
    obj[key] = decodeUrl(options[key]);
  });
  return obj;
}

/**
 * 获取BaseUrl
 * @param url
 */
export function getBaseUrl(url) {
  const base = url.split('?');
  return base[0].replace(/\?[(&*)(\w*)(=*)(\w*)]*$/g, '');
}

/**
 * 生成URL
 * @param baseUrl
 * @param options
 * @returns {string}
 */
export function generateUrl(baseUrl, options) {
  return validator.isEmptyObj(options) ? baseUrl : `${baseUrl}?${generateQuery(options)}`;
}

/**
 * 追加query
 * @param str
 * @param options
 * @returns {string}
 */
export function appendQuery(str, options) {
  const base = getBaseUrl(str);
  const parse = parseQuery(str);
  const query = { ...parse, ...options };
  return generateUrl(base, query);
}

/**
 * 简单加密
 * @param code
 * @returns {string}
 */
export function compile(code) {
  let result = String.fromCharCode(code.charCodeAt(0) + code.length);
  for (let i = 1; i < code.length; i++) {
    result += String.fromCharCode(code.charCodeAt(i) + code.charCodeAt(i - 1));
  }
  return encodeURI(result);
}

/**
 * 是否支持本地缓存storage
 * @returns {boolean}
 */
export function supperStorage() {
  try {
    window.localStorage.setItem('test', '');
    window.localStorage.removeItem('test');
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * 从本地缓存获取值
 * @param name
 * @returns {string | null}
 */
export function getFromLocalStorage(name) {
  return window.localStorage.getItem(name);
}

/**
 * 设置到本地缓存
 * @param name
 * @param value
 */
export function setToLocalStorage(name, value) {
  return window.localStorage.setItem(name, value);
}

/**
 * 从本地缓存删除
 * @param name
 */
export function removeFromLocalStorage(name) {
  return window.localStorage.removeItem(name);
}

/**
 * 获取根域名
 * @returns {string}
 */
export function getRootDomain() {
  const KEY = `__TEST_RD__${Date.now()}`;
  const Reg = new RegExp(`(^|;)\\s*${KEY}=1`);
  const domain = document.domain || window.location.hostname;
  const list = domain.split('.');
  let len = list.length;
  let tempDomain = '';
  let tempCookie = '';

  // eslint-disable-next-line no-plusplus
  while (len--) {
    tempDomain = list.slice(len).join('.');
    tempCookie = `${KEY}=1;domain=.${tempDomain}`;

    document.cookie = tempCookie;

    if (Reg.test(document.cookie)) {
      document.cookie = `${tempCookie};expires=${(new Date(0)).toUTCString()}`;
      return tempDomain;
    }
  }
  return '';
}

/**
 * 获取cookie 配置
 * @param path
 * @returns {{path: string}}
 */
export function getCookieOptions(path = '/') {
  const options = {
    path,
  };
  const domain = getRootDomain();
  if (domain !== '') {
    options.domain = domain;
  }
  return options;
}

/**
 * 从缓存中获取值
 * @param name
 * @returns {*}
 */
export function getFromStorage(name) {
  if (!supperStorage()) {
    return Cookies.get(`${name}`) || '';
  }
  return getFromLocalStorage(name);
}

/**
 * 设置缓存
 * @param name
 * @param value
 * @returns {*}
 */
export function setToStorage(name, value) {
  if (!supperStorage()) {
    return Cookies.set(`${name}`, value, { path: '/' });
  }
  return setToLocalStorage(name, value);
}

/**
 * 删除缓存
 * @param name
 * @returns {*}
 */
export function removeFormStorage(name) {
  if (!supperStorage()) {
    return Cookies.remove(`${name}`, { path: '/' });
  }
  return removeFromLocalStorage(name);
}

// ==================== 认证相关 ====================

/**
 * 获取UID
 */
export function getUID() {
  return Cookies.get(`${UID_NAME}`) || 0;
}

/**
 * 获取OpenId
 */
export function getOpenId() {
  return Cookies.get(`${UOPID_NAME}`) || 0;
}

/**
 * 设置OpenId
 */
export function setOpenId(val) {
  return Cookies.set(`${UOPID_NAME}`, val, { expires: 3 });
}

/**
 * 缓存验证token
 * @param val
 * @returns {*}
 */
export function setAuth(val) {
  return setToStorage(`${TOKEN_NAME}`, val);
}

/**
 * 获取token
 */
export function getAuth() {
  return getFromStorage(`${TOKEN_NAME}`) || '';
}

/**
 * 设置WebView 中的token 至cookie
 * @param val
 * @returns {*}
 */
export function setWebViewAuth(val) {
  return Cookies.set(`${TOKEN_NAME}`, val);
}

/**
 * 获取微信录音权限
 * @returns {*}
 */
export function getRecordAuth() {
  return getFromStorage(RECORD_AUTH_NAME);
}

/**
 * 设置微信录音权限
 * @returns {*}
 */
export function setRecordAuth() {
  return setToStorage(RECORD_AUTH_NAME, 'true');
}

// ==================== 设备/浏览器判断 ====================

/**
 * 是否微信浏览器内
 * @returns {boolean}
 */
export function isWeiXinBrowser() {
  return (/micromessenger/i).test(window.navigator.userAgent);
}

/**
 * 获取用户UserAgent
 * @returns {string}
 */
export function getUserAgent() {
  return window.navigator.userAgent;
}

/**
 * 判断是否在PC
 * @returns {boolean}
 */
export function isPC() {
  const userAgentInfo = navigator.userAgent;
  const Agents = ['Android', 'iPhone', 'iPad', 'iPod', 'Windows Phone'];
  return !Agents.find((item) => userAgentInfo.includes(item));
}

/**
 * 是否安卓系统
 * @returns {boolean}
 */
export function isAndroid() {
  const ua = getUserAgent();
  return ua.indexOf('Android') > -1 || ua.indexOf('Adr') > -1;
}

/**
 * 是否iOs系统
 * @returns {boolean}
 */
export function isIOS() {
  const ua = getUserAgent();
  return !!ua.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
}

/**
 * 是否iPad系统
 * @returns {boolean}
 */
export function isIPad() {
  const ua = getUserAgent();
  return ua.indexOf('iPad') > -1;
}

// ==================== URL/路由相关 ====================

/**
 * 获取当前页面query
 * @returns {{}}
 */
export function getLocationQuery() {
  const { location } = window;
  const { search } = location;
  let query = {};
  if (search !== '') {
    query = parseQuery(search);
  }
  return query;
}

/**
 * 获取跳转的URL
 * @returns {string}
 */
export function getRedirectPath() {
  const { location } = window;
  const { pathname } = location;
  const blackList = [
    `${BASE_URL}/login`,
    `${BASE_URL}/login/mobile`,
    `${BASE_URL}/register`,
    `${BASE_URL}/password/reset`,
  ];
  const query = getLocationQuery();
  const { redirectTo } = query;
  if (redirectTo) return redirectTo;
  if (!blackList.includes(pathname)) {
    return pathname;
  }
  return `${HOME_URL}`;
}

/**
 * 缓存回退url
 */
export function storageRedirectPath() {
  const path = getRedirectPath();
  setToStorage(REDIRECT_NAME, path);
}

/**
 * 获取缓存的回退url
 * @returns {*}
 */
export function getStorageRedirect(redirectTo) {
  if (redirectTo && redirectTo !== '') {
    return redirectTo;
  }
  const result = getFromStorage(REDIRECT_NAME);
  if (result != null && result !== '') {
    return result;
  }
  return HOME_URL;
}

/**
 * 删除回退url
 */
export function removeStorageRedirect() {
  removeFormStorage(REDIRECT_NAME);
}

// ==================== CSS相关 ====================

/**
 * px 转换rem
 * @param px
 * @param viewportWidth
 * @returns {string}
 */
export function addUnit(px, viewportWidth = 750) {
  return `${px / (viewportWidth / 10)}rem`;
}

/**
 * px 转换vw
 * @param px
 * @param viewportWidth
 * @returns {number}
 */
export function pxToVw(px, viewportWidth = 750) {
  return px / (viewportWidth / 100);
}

/**
 * 获取当前真实的px
 * @param px
 * @param viewportWidth
 * @returns {number}
 */
export function getRealPxInViewport(px, viewportWidth = 750) {
  const { clientWidth } = document.body;
  return Math.ceil(px * clientWidth / viewportWidth);
}

/**
 * 是否支持Webp
 * @returns {boolean}
 */
export function isSupportWebp() {
  try {
    return document.createElement('canvas').toDataURL('image/webp', 0.5).indexOf('data:image/webp') === 0;
  } catch (e) {
    return false;
  }
}

// ==================== 其他工具 ====================

/**
 * 将num 控制在min/max 之间
 * @param num
 * @param min
 * @param max
 * @returns {number}
 */
export function rangeNum(num, min, max) {
  return Math.min(Math.max(num, min), max);
}

/**
 * 将元素滑动至顶部
 * @param element
 * @param offsetTop
 */
export function scrollElementTop(element, offsetTop = 0) {
  const top = Math.floor(element.offsetTop - offsetTop);
  window.scrollTo({
    top,
    behavior: 'smooth',
  });
}

/**
 * 防抖
 * @param fn
 * @param delay
 * @returns {function(...[*]=)}
 */
export function debounce(fn, delay = 500) {
  let interval = null;
  return () => {
    if (interval) {
      clearInterval(interval);
    }
    interval = setTimeout((...args) => {
      fn.apply(this, args);
      clearInterval(interval);
    }, delay);
  };
}

/**
 * 节流
 * @param fn
 * @param delay
 * @returns {function(...[*]=)}
 */
export function throttle(fn, delay = 1000) {
  let last = 0;
  return () => {
    const now = new Date();
    if (now - last > delay) {
      // eslint-disable-next-line prefer-rest-params
      fn.apply(this, arguments);
      last = now;
    }
  };
}
