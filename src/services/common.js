/**
 * 公共 API 服务
 * 存放通用的接口请求
 */
import { getRequest } from '@/utils/request';

const request = getRequest();

/**
 * 获取系统配置
 * @returns {Promise}
 */
export function getSystemConfig() {
  return request.get('/api/config');
}

/**
 * 上传文件
 * @param {FormData} formData - 文件数据
 * @returns {Promise}
 */
export function uploadFile(formData) {
  return request.post('/api/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

/**
 * 获取省市区数据
 * @param {number} parentId - 父级ID
 * @returns {Promise}
 */
export function getAreaList(parentId = 0) {
  return request.get('/api/area', { parentId });
}

export default {
  getSystemConfig,
  uploadFile,
  getAreaList,
};
