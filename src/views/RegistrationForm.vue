<template>
  <div class="form-container">
    <van-nav-bar v-if="!isSubmitted" title="报名表">
      <template #right>
        <van-button 
          v-if="isDevelopment"
          size="small" 
          type="primary" 
          @click="fillTestData" 
          plain
        >
          测试数据
        </van-button>
      </template>
    </van-nav-bar>

    <!-- 成功提交后的显示 -->
    <div v-if="isSubmitted" class="success-container">
      <div class="success-icon">
        <van-icon name="checked" size="60" color="#07c160" />
      </div>
      <div class="success-message">提交成功！</div>
      <div class="success-tip">感谢您的提交，我们会尽快与您联系</div>
    </div>

    <!-- 报名表表单 -->
    <van-form v-else @submit="onSubmit">
      <van-cell-group inset>
        <!-- 姓名 -->
        <van-field
          v-model="formData.name"
          name="name"
          label="姓名"
          placeholder="请输入姓名"
          :rules="[{ required: true, message: '请输入姓名' }]"
        />

        <!-- 性别 -->
        <van-field
          name="gender"
          label="性别"
          :rules="[{ required: true, message: '请选择性别' }]"
        >
          <template #input>
            <van-radio-group v-model="formData.gender" direction="horizontal">
              <van-radio name="male">男</van-radio>
              <van-radio name="female">女</van-radio>
            </van-radio-group>
          </template>
        </van-field>

        <!-- 联系电话 -->
        <van-field
          v-model="formData.phone"
          name="phone"
          label="联系电话"
          placeholder="请输入联系电话"
          :rules="[
            {
              required: true,
              message: '请输入正确的手机号',
              pattern: /^1[3-9]\d{9}$/,
            },
          ]"
        />

        <!-- 校内岗位 -->
        <van-field
          v-model="formData.campusPosition"
          name="campusPosition"
          label="校内岗位"
          placeholder="请输入校内岗位"
          :rules="[{ required: true, message: '请输入校内岗位' }]"
        />

        <!-- 家长电话 -->
        <van-field
          v-model="formData.parentPhone"
          name="parentPhone"
          label="家长电话"
          placeholder="请输入家长电话"
          :rules="[
            {
              required: true,
              message: '请输入正确的家长电话',
              pattern: /^1[3-9]\d{9}$/,
            },
          ]"
        />

        <!-- 身份证号码 -->
        <van-field
          v-model="formData.idNumber"
          name="idNumber"
          label="身份证号码"
          placeholder="请输入身份证号码"
          :rules="[
            {
              required: true,
              message: '请输入正确的身份证号码',
              pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,
            },
          ]"
        />

        <!-- 想报班型 -->
        <van-field
          v-model="formData.className"
          is-link
          readonly
          name="className"
          label="班型"
          placeholder="请选择班型"
          :rules="[{ required: true, message: '请选择班型' }]"
          @click="showClassTypePicker = true"
        />

        <!-- 辅导员姓名 -->
        <van-field
          v-model="formData.counselorName"
          name="counselorName"
          label="辅导员姓名"
          placeholder="请输入辅导员姓名"
        />

        <!-- 目标专业1 -->
        <van-field
          v-model="formData.targetMajor1"
          name="targetMajor1"
          label="目标专业1"
          placeholder="请输入目标专业1"
          :rules="[{ required: true, message: '请输入目标专业1' }]"
        />

        <!-- 目标专业2 -->
        <van-field
          v-model="formData.targetMajor2"
          name="targetMajor2"
          label="目标专业2"
          placeholder="请输入目标专业2"
        />

        <!-- 目标院校1 -->
        <van-field
          v-model="formData.targetSchool1"
          name="targetSchool1"
          label="目标院校1"
          placeholder="请输入目标院校1"
          :rules="[{ required: true, message: '请输入目标院校1' }]"
        />

        <!-- 目标院校2 -->
        <van-field
          v-model="formData.targetSchool2"
          name="targetSchool2"
          label="目标院校2"
          placeholder="请输入目标院校2"
        />

        <!-- 监管方式 -->
        <van-field
          v-model="formData.supervisionType"
          is-link
          readonly
          name="supervisionType"
          label="监管方式"
          placeholder="请选择监管方式"
          :rules="[{ required: true, message: '请选择监管方式' }]"
          @click="showSupervisionPicker = true"
        />

        <!-- 现就读院校 -->
        <van-field
          v-model="formData.currentSchool"
          name="currentSchool"
          label="现就读院校"
          placeholder="请输入现就读院校"
        />

        <!-- 报培专业类别 -->
        <van-field
          v-model="formData.trainingCategory"
          is-link
          readonly
          name="trainingCategory"
          label="报培专业类别"
          placeholder="请选择专业类别"
          :rules="[{ required: true, message: '请选择报培专业类别' }]"
          @click="showTrainingCategoryPicker = true"
        />

        <!-- 服务选项 -->
        <van-field
          v-model="formData.serviceOptions"
          is-link
          readonly
          name="serviceOptions"
          label="服务选项"
          placeholder="请选择服务选项"
          :rules="[{ required: true, message: '请选择服务选项' }]"
          @click="showServiceOptions = true"
        />

        <!-- 所属招生老师 -->
        <van-field
          v-model="formData.admissionTeacher"
          name="admissionTeacher"
          label="所属招生老师"
          placeholder="请输入招生老师姓名"
        />

        <!-- 教务老师 -->
        <van-field
          v-model="formData.educationalTeacher"
          name="educationalTeacher"
          label="教务老师"
          placeholder="请输入教务老师姓名"
        />
      </van-cell-group>

      <!-- 添加底部内边距，防止内容被固定按钮遮挡 -->
      <div style="height: 80px"></div>

      <!-- 固定在底部的提交按钮 -->
      <div class="submit-btn-container">
        <van-button
          round
          block
          type="primary"
          native-type="submit"
          class="submit-btn"
        >
          提交
        </van-button>
      </div>
    </van-form>

    <!-- 班型选择器 -->
    <van-popup v-model:show="showClassTypePicker" position="bottom">
      <van-picker
        :columns="classTypeOptions"
        @confirm="onConfirmClassType"
        @cancel="showClassTypePicker = false"
        show-toolbar
        title="选择班型"
      />
    </van-popup>

    <!-- 监管方式选择器 -->
    <van-popup v-model:show="showSupervisionPicker" position="bottom">
      <van-picker
        :columns="supervisionOptions"
        @confirm="onConfirmSupervision"
        @cancel="showSupervisionPicker = false"
        show-toolbar
        title="选择监管方式"
      />
    </van-popup>

    <!-- 专业类别选择器 -->
    <van-popup v-model:show="showTrainingCategoryPicker" position="bottom">
      <van-picker
        :columns="trainingCategoryOptions"
        @confirm="onConfirmTrainingCategory"
        @cancel="showTrainingCategoryPicker = false"
        show-toolbar
        title="选择专业类别"
      />
    </van-popup>

    <!-- 服务选项选择器 -->
    <van-popup v-model:show="showServiceOptions" position="bottom">
      <van-picker
        :columns="serviceOptionsList"
        @confirm="onConfirmServiceOptions"
        @cancel="showServiceOptions = false"
        show-toolbar
        title="选择服务选项"
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { showSuccessToast, showFailToast } from 'vant'
import { submitEnrollForm } from '@/api/enroll'
import { useRouter } from 'vue-router'

const router = useRouter()

// 提交状态
const isSubmitted = ref(false)

// 检查是否开发环境
const isDevelopment = import.meta.env.MODE === 'development'

// 填充测试数据
const fillTestData = () => {
  formData.value = {
    name: '张三',
    gender: 'male',
    phone: '13800138000',
    campusPosition: '班长',
    parentPhone: '13900139000',
    idNumber: '110101199001011234',
    className: 'VIP班',
    classId: 4,
    counselorName: '李老师',
    targetMajor1: '计算机科学与技术',
    targetMajor2: '软件工程',
    targetSchool1: '清华大学',
    targetSchool2: '北京大学',
    supervisionType: '严格',
    currentSchool: '北京信息科技大学',
    trainingCategory: '普通类',
    serviceOptions: '单词打卡,单词默写',
    admissionTeacher: '王老师',
    educationalTeacher: '赵老师',
    status: 'no-enroll',
    receivables: 20000
  }
}

// 表单数据
const formData = ref({
  name: '', // 姓名
  gender: 'male', // 性别
  phone: '', // 联系电话
  campusPosition: '', // 校内岗位
  parentPhone: '', // 家长电话
  idNumber: '', // 身份证号码
  classId: null, // 班型ID
  className: '', // 班型
  counselorName: '', // 辅导员姓名
  targetMajor1: '', // 目标专业1
  targetMajor2: '', // 目标专业2
  targetSchool1: '', // 目标院校1
  targetSchool2: '', // 目标院校2
  supervisionType: '', // 监管方式
  currentSchool: '', // 现就读院校
  trainingCategory: '', // 报培专业类别
  serviceOptions: [], // 服务选项
  admissionTeacher: '', // 所属招生老师
  educationalTeacher: '', // 教务老师
  status: 'no-enroll', // 状态
  receivables: 0, // 应收费用
})

// 控制选择器显示/隐藏
const showClassTypePicker = ref(false)
const showSupervisionPicker = ref(false)
const showTrainingCategoryPicker = ref(false)
const showServiceOptions = ref(false)

// 班型选项（实际应从接口获取）
const classTypeOptions = ref([
  { text: '基础班', value: 1, price: 5000 },
  { text: '提高班', value: 2, price: 8000 },
  { text: '冲刺班', value: 3, price: 12000 },
  { text: 'VIP班', value: 4, price: 20000 },
])

// 监管方式选项
const supervisionOptions = [
  { text: '严格', value: 'strict' },
  { text: '一般', value: 'normal' },
  { text: '不监管', value: 'none' },
]

// 专业类别选项
const trainingCategoryOptions = [
  { text: '艺术类', value: 'art' },
  { text: '普通类', value: 'normal' },
  { text: '医学类', value: 'medical' },
]

// 服务选项
const serviceOptionsList = [
  { text: '单词打卡', value: 'word_checkin' },
  { text: '单词默写', value: 'word_dictation' },
  { text: '背诵线下进行', value: 'recitation_offline' },
]

// 班型选择确认
const onConfirmClassType = ({ selectedOptions }) => {
  formData.value.className = selectedOptions[0].text
  formData.value.classId = selectedOptions[0].value
  formData.value.receivables = selectedOptions[0].price || 0
  showClassTypePicker.value = false
}

// 监管方式选择确认
const onConfirmSupervision = ({ selectedOptions }) => {
  formData.value.supervisionType = selectedOptions[0].text
  showSupervisionPicker.value = false
}

// 专业类别选择确认
const onConfirmMajorType = ({ selectedOptions }) => {
  formData.value.trainingMajorType = selectedOptions[0].text
  showMajorTypePicker.value = false
}

// 服务选项选择确认
const onConfirmServiceOptions = ({ selectedOptions }) => {
  formData.value.serviceOptions = selectedOptions[0].text
  showServiceOptions.value = false
}

// 表单提交
const onSubmit = async (values) => {
  try {
    await submitEnrollForm(values)
    // 设置提交状态为已提交
    isSubmitted.value = true
  } catch (error) {
    console.error('提交失败:', error)
    showFailToast('提交失败，请检查网络后重试')
  }
}
</script>

<style scoped>
/* 基础样式重置 */
.form-container {
  padding-top: 46px; /* 导航栏高度 */
  min-height: 100vh;
  background-color: #f5f7fa;
  box-sizing: border-box;
  max-width: 600px;
  margin: 0 auto;
  position: relative;
}

/* 成功提交后的样式 */
.success-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  text-align: center;
  padding: 0 40px;
}

.success-icon {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 100px;
  background-color: #f0f9eb;
  border-radius: 50%;
  animation: bounceIn 0.5s;
}

.success-message {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 10px;
}

.success-tip {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

@keyframes bounceIn {
  0% {
    transform: scale(0.8);
    opacity: 0;
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

/* 固定导航栏 */
.van-nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  max-width: 600px;
  margin: 0 auto;
}

/* 表单项组 */
.van-cell-group {
  margin-bottom: 12px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}
:deep(.van-cell-group--inset) {
  margin: 0;
}

/* 表单项 */
:deep(.van-cell) {
  padding: 12px 10px;
  color: #333;
  background-color: #fff;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  min-height: 48px;
}

:deep(.van-cell:active) {
  background-color: #f8f8f8;
}

/* 表单项标签 */
:deep(.van-field) {
  width: 100%;
  display: flex;
  align-items: center;
  position: relative;
}

:deep(.van-field__label) {
  color: #666;
  font-size: 14px;
  width: 100px;
  flex: none;
  margin-right: 12px;
  position: relative;
  padding-left: 10px;
}

:deep(.van-field--required .van-field__label)::before {
  content: '*';
  color: #ee0a24;
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
}

/* 必填项标记 */
:deep(.van-field--required) .van-field__label::before {
  color: #ee0a24;
  content: '*';
  margin-right: 4px;
}

/* 输入框文本 */
:deep(.van-field__control) {
  color: #333;
  text-align: right;
  font-size: 14px;
  flex: 1;
  min-width: 0;
}

:deep(.van-field__control::placeholder) {
  color: #bbb;
}

/* 单选按钮组 */
:deep(.van-radio-group) {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  flex: 1;
}

:deep(.van-radio) {
  margin-right: 0;
}

/* 选择器样式 */
:deep(.van-cell__value) {
  color: #333;
  flex: 1;
  text-align: right;
  padding-right: 16px;
}

:deep(.van-cell--clickable) {
  padding: 12px 16px;
}

:deep(.van-cell--clickable:active) {
  background-color: #f8f8f8;
}

/* 选择器右侧箭头 */
:deep(.van-cell:not(.van-field) .van-cell__right-icon) {
  color: #969799;
  font-size: 16px;
  margin-left: 4px;
}

/* 表单项间的分割线 */
:deep(.van-cell:not(:last-child)::after) {
  left: 16px;
  right: 0;
  border-bottom-color: #f0f0f0;
}

/* 底部提交按钮 */
.submit-btn-container {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 12px 16px;
  background-color: #fff;
  z-index: 999;
  box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.05);
  padding-bottom: calc(12px + constant(safe-area-inset-bottom));
  padding-bottom: calc(12px + env(safe-area-inset-bottom));
}

.submit-btn {
  width: 100%;
  height: 44px;
  line-height: 44px;
  background-color: #1989fa;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  transition: all 0.2s;
  max-width: 600px;
  margin: 0 auto;
  display: block;
}

.submit-btn:active {
  background-color: #1577e6;
  transform: translateY(1px);
}

/* 选择器弹窗 */
:deep(.van-picker) {
  --van-picker-toolbar-height: 48px;
  --van-picker-title-font-size: 16px;
  --van-picker-option-font-size: 15px;
  --van-picker-option-text-color: #333;
  --van-picker-option-selected-text-color: #1989fa;
}

:deep(.van-picker__toolbar) {
  height: 48px;
  line-height: 48px;
  border-bottom: 1px solid #f0f0f0;
}

:deep(.van-picker__confirm) {
  color: #1989fa;
  font-weight: 500;
}

:deep(.van-picker__cancel) {
  color: #969799;
}

/* 响应式调整 */
@media (max-width: 374px) {
  .form-container {
    padding: 12px 12px 90px;
  }

  :deep(.van-cell) {
    padding: 12px 14px;
    font-size: 14px;
  }

  :deep(.van-field__label) {
    width: 90px;
  }
}
</style>
