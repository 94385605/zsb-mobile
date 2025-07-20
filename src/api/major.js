import axios from 'axios'
import { API_CONFIG } from '../config'

/**
 * 获取专业列表
 * @param {Object} params - 查询参数
 * @param {string} [params.bkMajor] - 专业名称关键字
 * @param {number} [params.pageNumber=1] - 页码
 * @param {number} [params.pageSize=10] - 每页数量
 * @returns {Promise} - 返回请求的Promise对象
 */
export const getMajorList = (params = {}) => {
  return axios.get(`${API_CONFIG.API_URL}/comparison/bkMajors`, {
    params: {
      ...params,
      pageNumber: params.pageNumber || 1,
      pageSize: params.pageSize || 10,
    },
    headers: {
      'Content-Type': 'application/json',
    },
  })
}
