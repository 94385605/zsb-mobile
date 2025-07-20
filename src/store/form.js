import { defineStore } from 'pinia'

export const useFormStore = defineStore('form', {
  state: () => ({
    formData: {
      name: '',
      gender: 'male',
      phone: '',
      campusPosition: '',
      parentPhone: '',
      idNumber: '',
      className: '',
      classId: null,
      counselorName: '',
      targetMajor1: '',
      targetMajor2: '',
      targetSchool1: '',
      targetSchool1Id: null,
      targetSchool2: '',
      targetSchool2Id: null,
      supervisionType: '',
      currentSchool: '',
      trainingCategory: '',
      serviceOptions: '',
      admissionTeacher: '',
      educationalTeacher: ''
    },
    isSubmitted: false
  }),

  actions: {
    // 更新表单项
    updateFormField(field, value) {
      this.formData[field] = value
    },
    
    // 更新整个表单
    updateFormData(newFormData) {
      this.formData = { ...this.formData, ...newFormData }
    },
    
    // 提交表单
    submitForm() {
      this.isSubmitted = true
      // 这里可以添加提交到服务器的逻辑
    },
    
    // 重置表单
    resetForm() {
      this.formData = {
        name: '',
        gender: 'male',
        phone: '',
        campusPosition: '',
        parentPhone: '',
        idNumber: '',
        className: '',
        classId: null,
        counselorName: '',
        targetMajor1: '',
        targetMajor2: '',
        targetSchool1: '',
        targetSchool1Id: null,
        targetSchool2: '',
        targetSchool2Id: null,
        supervisionType: '',
        currentSchool: '',
        trainingCategory: '',
        serviceOptions: '',
        admissionTeacher: '',
        educationalTeacher: ''
      }
      this.isSubmitted = false
    }
  },
  
  // 禁用所有状态的持久化
  persist: false,
})
