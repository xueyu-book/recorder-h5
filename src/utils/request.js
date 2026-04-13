import axios from 'axios';

/**
 * HTTP 请求封装
 * 基于 axios 的最佳实践方案
 */
class Request {
  constructor(config = {}) {
    // 默认配置
    this.config = {
      baseURL: config.baseURL || '',
      timeout: config.timeout || 10000,
      headers: config.headers || {
        'Content-Type': 'application/json',
      },
      withCredentials: config.withCredentials || false,
    };

    // axios 实例
    this.instance = axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout,
      headers: this.config.headers,
      withCredentials: this.config.withCredentials,
    });

    // 请求队列（用于取消请求）
    this.pendingRequests = new Map();

    // 设置拦截器
    this.setupInterceptors();
  }

  /**
   * 设置请求/响应拦截器
   */
  setupInterceptors() {
    // 请求拦截器
    this.instance.interceptors.request.use(
      (config) =>
        // 可在此处添加 token 等认证信息
        // const token = getToken();
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        config,
      (error) => Promise.reject(error),
    );

    // 响应拦截器
    this.instance.interceptors.response.use(
      (response) => {
        // 可根据实际业务需求处理响应数据
        const { data } = response;
        return data;
      },
      (error) => {
        // 统一错误处理
        const { response } = error;
        let message = '请求失败';

        if (response) {
          switch (response.status) {
            case 400:
              message = '请求参数错误';
              break;
            case 401:
              message = '未授权，请登录';
              break;
            case 403:
              message = '拒绝访问';
              break;
            case 404:
              message = '请求资源不存在';
              break;
            case 500:
              message = '服务器内部错误';
              break;
            default:
              message = `请求失败: ${response.status}`;
          }
        } else if (error.message.includes('timeout')) {
          message = '请求超时';
        } else if (error.message.includes('Network')) {
          message = '网络错误';
        }

        // eslint-disable-next-line no-param-reassign
        error.message = message;
        return Promise.reject(error);
      },
    );
  }

  /**
   * 判断是否为完整 URL
   * @param {string} url - 请求地址
   * @returns {boolean}
   */
  static isAbsoluteURL(url) {
    return /^https?:\/\//.test(url);
  }

  /**
   * 构建完整 URL
   * @param {string} url - 请求地址
   * @returns {string}
   */
  buildURL(url) {
    // 如果是完整 URL，直接返回
    if (Request.isAbsoluteURL(url)) {
      return url;
    }
    // 否则拼接 baseURL
    return `${this.config.baseURL}${url}`;
  }

  /**
   * GET 请求
   * @param {string} url - 请求地址
   * @param {object} params - 查询参数
   * @param {object} config - 额外配置
   * @returns {Promise}
   */
  get(url, params = {}, config = {}) {
    return this.instance.get(url, {
      params,
      ...config,
    });
  }

  /**
   * POST 请求
   * @param {string} url - 请求地址
   * @param {object} data - 请求体数据
   * @param {object} config - 额外配置
   * @returns {Promise}
   */
  post(url, data = {}, config = {}) {
    return this.instance.post(url, data, config);
  }

  /**
   * PUT 请求
   * @param {string} url - 请求地址
   * @param {object} data - 请求体数据
   * @param {object} config - 额外配置
   * @returns {Promise}
   */
  put(url, data = {}, config = {}) {
    return this.instance.put(url, data, config);
  }

  /**
   * DELETE 请求
   * @param {string} url - 请求地址
   * @param {object} params - 查询参数
   * @param {object} config - 额外配置
   * @returns {Promise}
   */
  delete(url, params = {}, config = {}) {
    return this.instance.delete(url, {
      params,
      ...config,
    });
  }

  /**
   * 取消请求
   * @param {string} cancelToken - 请求标识
   */
  cancel(cancelToken) {
    const config = this.pendingRequests.get(cancelToken);
    if (config) {
      // 创建一个 CancelToken 对象来取消请求
      const source = axios.CancelToken.source();
      source.cancel('请求已取消');
      this.pendingRequests.delete(cancelToken);
    }
  }
}

// 默认实例
let defaultInstance = null;

/**
 * 获取默认请求实例
 * @param {object} config - 配置选项
 * @returns {Request}
 */
export function getRequest(config = {}) {
  if (!defaultInstance) {
    defaultInstance = new Request({
      baseURL: process.env.VUE_APP_BASE_URL || '',
      ...config,
    });
  }
  return defaultInstance;
}

/**
 * 创建新的请求实例
 * @param {object} config - 配置选项
 * @returns {Request}
 */
export function createRequest(config = {}) {
  return new Request(config);
}

export default Request;
