import axios from 'axios'
import { API_CONFIG } from '../config'

/**
 * @typedef {Object} IntentionFormData
 * @property {string} name - 姓名
 * @property {string} phone - 电话
 * @property {string} className - 班级
 * @property {string} targetSchoolType - 目标院校性质
 * @property {string} studyType - 参培/自学
 * @property {string} counselorName - 辅导员姓名
 * @property {string} wantedMaterials - 想要资料（输入）
 */

export const submitEnrollForm = (formData) => {
  return axios.post(`${API_CONFIG.BASE_URL}${API_CONFIG.API_PREFIX}/enrollForm/addEnrollForm`, formData, {
    headers: {
      'Content-Type': 'application/json',
    },
  })
}

/**
 * 提交意向表
 * @param {IntentionFormData} formData - 意向表数据
 * @returns {Promise} - 返回请求的Promise对象
 */
export const submitIntentionForm = (formData) => {
  return axios.post(`${API_CONFIG.BASE_URL}${API_CONFIG.API_PREFIX}/intention/addIntention`, formData, {
    headers: {
      'Content-Type': 'application/json',
    },
  })
}
