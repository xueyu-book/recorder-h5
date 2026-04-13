/**
 * 首页 API 服务
 * 存放首页相关的接口请求
 */
import axios from 'axios';
import { getRequest } from '@/utils/request';

const request = getRequest();

// 上传图片接口地址（开发环境走代理，生产环境直接访问）
const IS_DEV = process.env.NODE_ENV === 'development';
const UPLOAD_PHOTO_URL = IS_DEV
  ? '/photo-api/app/index.php?c=cxPhoto&a=wxjapi&kind=printpic'
  : 'https://v3.ysdpho.com/app/index.php?c=cxPhoto&a=wxjapi&kind=printpic';

/**
 * 获取首页轮播图
 * @returns {Promise}
 */
export function getBanners() {
  return request.get('/api/banners');
}

/**
 * 获取首页推荐列表
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.pageSize - 每页数量
 * @returns {Promise}
 */
export function getRecommendList(params) {
  const { page = 1, pageSize = 10 } = params;
  return request.get('/api/recommend', { page, pageSize });
}

/**
 * 获取公告列表
 * @returns {Promise}
 */
export function getNoticeList() {
  return request.get('/api/notices');
}

/**
 * 示例：直接访问完整URL
 * 调用第三方API时可以使用
 * @returns {Promise}
 */
export function getExternalData() {
  return request.get('https://api.example.com/data');
}

/**
 * 上传打印图片
 * @param {object} params - 上传参数
 * @param {number} params.eqId - 机器编号
 * @param {File} params.file - 图片文件
 * @param {string} params.name - 名称
 * @returns {Promise}
 */
export function uploadPrintPhoto(params) {
  const {
    eqId,
    file,
    name,
    voiceid,
  } = params;
  const formData = new FormData();
  formData.append('eq_id', eqId);
  formData.append('file', file);
  formData.append('name', name);
  // eslint-disable-next-line no-unused-expressions
  voiceid && formData.append('voiceid', voiceid);

  // 使用原生 axios，让浏览器自动设置 Content-Type
  return axios.post(UPLOAD_PHOTO_URL, formData);
}

// 获取相框列表接口地址
const PHOTO_DECO_URL = IS_DEV
  ? '/photo-api/app/index.php?c=cxPhoto&a=wxjapi&kind=image'
  : 'https://v3.ysdpho.com/app/index.php?c=cxPhoto&a=wxjapi&kind=image';

/**
 * 获取相框列表
 * @param {object} params - 查询参数
 * @param {number} params.eqId - 机器编号
 * @returns {Promise}
 */
export function getPhotoDecoList(params) {
  const { eqId } = params;
  return axios.get(PHOTO_DECO_URL, {
    params: { eq_id: eqId },
  });
}

// 上传录音接口地址
const UPLOAD_VOICE_URL = IS_DEV
  ? '/photo-api/app/index.php?c=cxPhoto&a=wxjapi&kind=voice'
  : 'https://v3.ysdpho.com/app/index.php?c=cxPhoto&a=wxjapi&kind=voice';

/**
 * 上传录音
 * @param {object} params - 上传参数
 * @param {number} params.eqId - 机器编号
 * @param {Blob} params.file - 录音文件
 * @param {string} params.name - 文件名
 * @returns {Promise}
 */
export function uploadVoice(params) {
  const { eqId, file, name } = params;
  const formData = new FormData();
  formData.append('eq_id', eqId);
  formData.append('file', file);
  formData.append('name', name);
  return axios.post(UPLOAD_VOICE_URL, formData);
}

// 打印图片接口地址
const PRINT_PHOTO_URL = IS_DEV
  ? '/photo-api/app/index.php?c=cxPhoto&a=wxjapi&kind=toprintpic'
  : 'https://v3.ysdpho.com/app/index.php?c=cxPhoto&a=wxjapi&kind=toprintpic';

/**
 * 打印图片
 * @param {object} params - 打印参数
 * @param {number} params.eqId - 机器编号
 * @param {string} params.imageUrl - 图片URL
 * @returns {Promise}
 */
export function printPhoto(params) {
  const { eqId, imageUrl } = params;
  return axios.post(PRINT_PHOTO_URL, null, {
    params: {
      openid: 'arpdfd',
      eq_id: eqId,
      code: 0,
      image_data: imageUrl,
      password: '',
    },
  });
}

export default {
  getBanners,
  getRecommendList,
  getNoticeList,
  getExternalData,
  uploadPrintPhoto,
  getPhotoDecoList,
  uploadVoice,
  printPhoto,
};
