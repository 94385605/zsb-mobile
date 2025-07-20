<template>
  <div class="form-container">
    <van-nav-bar v-if="!isSubmitted" title="意向表" />

    <!-- 成功提交后的显示 -->
    <div v-if="isSubmitted" class="success-container">
      <div class="success-icon">
        <van-icon name="checked" size="60" color="#07c160" />
      </div>
      <div class="success-message">提交成功！</div>
      <div class="success-tip">感谢您的提交，我们会尽快与您联系</div>
    </div>

    <!-- 表单 -->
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

        <!-- 电话 -->
        <van-field
          v-model="formData.phone"
          name="phone"
          label="电话"
          type="tel"
          placeholder="请输入联系电话"
          :rules="[
            {
              required: true,
              message: '请输入正确的手机号',
              pattern: /^1[3-9]\d{9}$/,
            },
          ]"
        />

        <!-- 班级 -->
        <van-field
          v-model="formData.className"
          name="className"
          label="班级"
          placeholder="请输入班级"
          :rules="[{ required: true, message: '请输入班级' }]"
        />

        <!-- 目标院校性质 -->
        <van-field
          v-model="formData.targetSchoolType"
          is-link
          readonly
          name="targetSchoolType"
          label="目标院校性质"
          placeholder="请选择目标院校性质"
          @click="showSchoolTypePicker = true"
          :rules="[{ required: true, message: '请选择目标院校性质' }]"
        />

        <!-- 学习方式 -->
        <van-field
          name="studyType"
          label="学习方式"
          :rules="[{ required: true, message: '请选择学习方式' }]"
        >
          <template #input>
            <van-radio-group
              v-model="formData.studyType"
              direction="horizontal"
            >
              <van-radio name="training">参培</van-radio>
              <van-radio name="selfStudy">自学</van-radio>
            </van-radio-group>
          </template>
        </van-field>

        <!-- 辅导员姓名 -->
        <van-field
          v-model="formData.counselorName"
          name="counselorName"
          label="辅导员姓名"
          placeholder="请输入辅导员姓名"
        />

        <!-- 想要资料 -->
        <van-field
          v-model="formData.wantedMaterials"
          name="wantedMaterials"
          label="想要资料"
          type="textarea"
          rows="3"
          autosize
          maxlength="500"
          placeholder="请输入您需要的资料信息"
          show-word-limit
        />
      </van-cell-group>

      <!-- 添加底部内边距，防止内容被固定按钮遮挡 -->
      <div style="height: 80px"></div>

      <!-- 固定底部的提交按钮 -->
      <div class="submit-btn-container">
        <button class="submit-btn" type="submit">提交</button>
      </div>
    </van-form>

    <van-popup v-model:show="showSchoolTypePicker" position="bottom">
      <van-picker
        :columns="schoolTypeOptions"
        @confirm="onConfirmSchoolType"
        @cancel="showSchoolTypePicker = false"
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { showSuccessToast, showToast } from 'vant'
import { submitIntentionForm } from '@/api/enroll'

// Mock 数据生成函数
const generateMockData = () => ({
  name: '张三',
  phone: '13800138000',
  className: '计算机应用技术2023级1班',
  targetSchoolType: 'public',
  studyType: 'training',
  counselorName: '李老师',
  wantedMaterials: '需要近三年的专升本考试真题和模拟题，以及专业课的复习资料。',
})

const showSchoolTypePicker = ref(false)

// 目标院校性质选项
const schoolTypeOptions = [
  { text: '公办', value: 'public' },
  { text: '民办', value: 'private' },
  { text: '独立学院', value: 'independent' },
  { text: '其他', value: 'other' },
]

const formData = ref({
  // 基本信息
  name: '',
  phone: '',

  // 学习信息
  className: '',
  targetSchoolType: '',
  studyType: 'training', // training: 参培, selfStudy: 自学

  // 其他信息
  counselorName: '',
  wantedMaterials: '',
})

// 提交状态
const isSubmitted = ref(false)

// 组件挂载时加载mock数据
onMounted(() => {
  // 只有开发环境加载mock数据
  if (import.meta.env.MODE === 'development') {
    const mockData = generateMockData()
    // 将mock数据合并到formData中
    Object.keys(mockData).forEach((key) => {
      if (formData.value.hasOwnProperty(key)) {
        formData.value[key] = mockData[key]
      }
    })
  }
})

// 选择目标院校性质
const onConfirmSchoolType = ({ selectedOptions }) => {
  formData.value.targetSchoolType = selectedOptions[0].text
  showSchoolTypePicker.value = false
}

const onSubmit = async (values) => {
  try {
    const response = await submitIntentionForm(values)

    if (response.data.code === 200) {
      // 设置提交状态为已提交
      isSubmitted.value = true
    } else {
      showToast(response.data.msg)
    }
  } catch (error) {
    console.error('提交失败:', error)
    showToast('提交失败，请检查网络后重试')
  }
}
</script>

<style scoped>
.form-container {
  padding: 0px 0 80px;
  background-color: #f5f7fa;
  min-height: 100vh;
  box-sizing: border-box;
  max-width: 600px;
  margin: 0 auto;
  font-size: 14px;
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

.van-cell-group--inset {
  margin: 0;
}

/* 表单项组 */
.van-cell-group {
  margin-bottom: 12px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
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

/* 文本域 */
:deep(.van-field__control--textarea) {
  text-align: left;
  padding: 8px 0;
  min-height: 80px;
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
</style>
