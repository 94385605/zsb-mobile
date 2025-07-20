<template>
  <div class="selection-container">
    <van-nav-bar
      :title="type === 'school' ? '选择学校' : '选择专业'"
      left-arrow
      @click-left="onClickLeft"
      fixed
      placeholder
      safe-area-inset-top
    />

    <div class="search-container">
      <van-search
        v-model="searchQuery"
        :placeholder="type === 'school' ? '搜索学校' : '搜索专业'"
        shape="round"
        @update:model-value="onSearch"
        class="search-input"
      />
    </div>

    <van-pull-refresh
      v-model="refreshing"
      @refresh="onRefresh"
      class="list-container"
    >
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
        :immediate-check="false"
        :offset="50"
      >
        <van-cell
          v-for="item in listData"
          :key="props.type === 'school' ? item.school_id : item.bkMajor"
          :title="props.type === 'school' ? item.name : item.bkMajor"
          :label="formatItemLabel(item)"
          @click="selectItem(item)"
          :class="props.type === 'school' ? 'school-item' : 'major-item'"
        />
      </van-list>
    </van-pull-refresh>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { showToast } from 'vant'
import { getSchoolList } from '@/api/school'
import { getMajorList } from '@/api/major'
import { useSchoolStore } from '@/store/school'

// 定义 props
const props = defineProps({
  type: {
    type: String,
    required: true,
    default: 'school',
  },
})

const router = useRouter()
const route = useRoute()
const schoolStore = useSchoolStore()

// 状态
const loading = ref(false)
const finished = ref(false)
const refreshing = ref(false)

const requesting = ref(false)
const searchQuery = ref('')
const listData = ref([])
const pagination = ref({
  page: 1,
  pageSize: 20,
  total: 0,
})

// 格式化项目标签
const formatItemLabel = (item) => {
  if (props.type === 'school') {
    return formatSchoolLabel(item)
  } else {
    // 专业信息的标签格式
    return [item.belongZkClass, item.belongBkClass].filter(Boolean).join(' · ')
  }
}

// 格式化学校信息
const formatSchoolLabel = (school) => {
  const {
    province_name = '',
    city_name = '',
    level_name = '',
    type_name = '',
    nature_name = '',
    tag_name = '',
    dual_class_name = '',
    f211,
    f985,
  } = school

  // 构建标签数组
  const tags = []
  if (dual_class_name) tags.push(dual_class_name)
  if (f211 === 1) tags.push('211')
  if (f985 === 1) tags.push('985')
  if (tag_name) tags.push(tag_name)

  // 构建基本信息
  const basicInfo = [
    province_name,
    city_name,
    level_name,
    type_name,
    nature_name,
  ].filter(Boolean)

  // 返回格式化的字符串
  return [basicInfo.join(' · '), tags.length > 0 ? `(${tags.join('、')})` : '']
    .filter(Boolean)
    .join(' ')
}

// 加载数据列表
const loadDataList = async (isRefresh = false) => {
  // 如果已经加载完成，则不再发起请求
  if (finished.value || requesting.value) {
    loading.value = false // 确保 loading 状态被重置
    return
  }

  requesting.value = true

  // 设置加载状态（由 van-list 管理）
  let response = null

  try {
    // 如果是刷新操作，重置分页
    if (isRefresh) {
      pagination.value.page = 1
      listData.value = []
      finished.value = false
    }

    const params = {
      pageNumber: pagination.value.page,
      pageSize: pagination.value.pageSize,
    }

    // 根据类型设置查询参数
    if (props.type === 'school') {
      params.name = searchQuery.value.trim()
      response = await getSchoolList(params)
    } else {
      params.bkMajor = searchQuery.value.trim()
      response = await getMajorList(params)
    }

    if (!response) {
      throw new Error('获取数据失败')
    }

    if (response.data.code === 200) {
      const { rows = [], count = 0 } = response.data.data || {}
      // 更新数据
      if (isRefresh) {
        listData.value = rows
      } else {
        listData.value = [...listData.value, ...rows]
      }

      // 更新分页信息
      pagination.value.total = count

      // 判断是否还有更多数据
      const hasMore =
        rows.length >= pagination.value.pageSize &&
        listData.value.length < count

      // 更新加载状态
      if (rows.length === 0 || listData.value.length >= count) {
        // 如果没有返回数据或已加载全部数据，则标记为已完成
        finished.value = true
      } else if (hasMore) {
        // 如果还有更多数据，增加页码
        pagination.value.page++
      }
    } else {
      throw new Error(response.data.msg || '加载失败')
    }
  } catch (error) {
    showToast(error.message || '加载失败，请稍后重试')
    finished.value = true
  } finally {
    // 只在非刷新操作时重置 loading 状态
    // 刷新操作由 onRefresh 方法处理
    if (!refreshing.value) {
      loading.value = false
    }

    requesting.value = false
  }
}

// 搜索数据
const onSearch = () => {
  if (loading.value) return
  finished.value = false
  loadDataList(true)
}

// 上拉加载更多
const onLoad = () => {
  if (!finished.value) {
    loadDataList(false)
  }
}

// 下拉刷新
const onRefresh = async () => {
  if (loading.value) {
    refreshing.value = false
    return
  }
  finished.value = false
  try {
    await loadDataList(true)
  } finally {
    refreshing.value = false
  }
}

// 选择项目（学校或专业）
const selectItem = (item) => {
  // 获取当前路由的查询参数
  const query = { ...route.query }
  // 设置选择的项目信息
  if (props.type === 'school') {
    query.selectedId = item.school_id
    query.selectedName = item.name
  } else {
    // 专业选择
    query.selectedId = item.bkMajor
    query.selectedName = item.bkMajor
    // 如果需要，可以添加更多专业相关信息
    query.belongZkClass = item.belongZkClass
    query.belongBkClass = item.belongBkClass
  }
  // 返回上一页并携带参数
  router.replace({
    path: '/registration',
    query: query,
  })
}

// 返回上一页
const onClickLeft = () => {
  router.back()
}

// 初始化
onMounted(() => {
  if (!['major', 'school'].includes(props.type)) {
    showToast('无效的选择类型')
    router.back()
    return
  }

  // 初始加载第一页数据
  if (!loading.value) {
    loadDataList(true)
  }
})
</script>

<style>
/* 修复 iOS 微信浏览器中的样式问题 */
:root {
  --background-color: #ffffff;
  --text-color: #333333;
  --cell-background: #ffffff;
  --cell-border-color: #f2f3f5;
}

/* 暗黑模式变量 */
@media (prefers-color-scheme: dark) {
  :root {
    --background-color: #1a1a1a;
    --text-color: #f5f5f5;
    --cell-background: #2a2a2a;
    --cell-border-color: #333;
  }
}

/* 修复 iOS 微信浏览器背景色问题 */
:global(html),
:global(body) {
  background-color: #ffffff !important;
  height: 100%;
  width: 100%;
  margin: 0;
  padding: 0;
  -webkit-overflow-scrolling: touch;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

/* 修复 iOS 滚动条样式 */
:global(::-webkit-scrollbar) {
  display: none;
  width: 0;
  height: 0;
  color: transparent;
}
</style>

<style scoped>
.selection-container {
  min-height: 100vh;
  background-color: #ffffff;
  box-sizing: border-box;
  overflow: hidden;
  color: var(--text-color);
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
  position: relative;
  z-index: 1;
  /* 修复 iOS 弹性滚动 */
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  /* 修复 iOS 点击延迟 */
  touch-action: manipulation;
}

.search-container {
  padding: 0 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.03);
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;
  width: 100%;
  /* 修复 iOS 毛玻璃效果 */
  background: rgba(255, 255, 255, 0.9);
  -webkit-backdrop-filter: saturate(180%) blur(10px);
  backdrop-filter: saturate(180%) blur(10px);
  /* 修复 iOS 定位问题 */
  position: -webkit-sticky;
  transform: translateZ(0);
  -webkit-transform: translateZ(0);
  /* 修复 iOS 点击穿透 */
  pointer-events: auto;
}

.search-input {
  padding: 0;
  background: transparent;
  --van-search-input-height: 36px;
  --van-search-input-padding: 0 16px;
  --van-search-input-border-radius: 18px;
  --van-search-input-background: var(--van-gray-2);
  --van-search-input-placeholder-color: var(--van-gray-7);
  --van-search-input-text-color: var(--van-gray-7);
  --van-search-input-clear-size: 16px;
  --van-search-input-clear-padding: 0 8px;
  --van-search-input-font-size: 14px;
  width: 100%;
  max-width: 600px;
}

:deep(.van-nav-bar__content) {
  height: var(--van-nav-bar-height);
}

.list-container {
  height: calc(100vh - var(--van-nav-bar-height) - 48px);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 0 16px;
  background-color: #ffffff;
  /* 修复 iOS 滚动条样式 */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  /* 确保背景色在 iOS 上正确显示 */
  -webkit-background-clip: padding-box;
  background-clip: padding-box;
  /* 修复 iOS 弹性滚动 */
  -webkit-overflow-scrolling: touch;
  /* 修复 iOS 滚动条 */
  &::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
    color: transparent;
  }
  /* 修复 iOS 点击穿透 */
  pointer-events: auto;
}

/* 隐藏 WebKit 浏览器的滚动条 */
.list-container::-webkit-scrollbar {
  display: none;
}

.school-item {
  margin-bottom: 12px;
  border-radius: 12px;
  overflow: hidden;
  background-color: var(--cell-background);
  border: 1px solid var(--cell-border-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  transition: transform 0.2s ease;
  /* 确保文字颜色正确 */
  color: var(--text-color);
}

.school-item:active {
  transform: translateY(2px);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);
}

:deep(.van-cell__title) {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-color);
  line-height: 24px;
  /* 修复 iOS 文字渲染 */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

:deep(.van-cell__label) {
  margin-top: 4px;
  color: var(--text-color);
  opacity: 0.7;
  font-size: 13px;
  line-height: 18px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  /* 修复 iOS 文字渲染 */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* 空状态样式 */
.empty-state {
  padding: 40px 0;
  text-align: center;
  color: var(--van-gray-7);
}

.empty-state-icon {
  font-size: 48px;
  margin-bottom: 16px;
  color: var(--van-gray-4);
}

.empty-state-text {
  font-size: 14px;
  line-height: 20px;
  color: var(--van-gray-7);
}

/* 暗黑模式适配 */
@media (prefers-color-scheme: dark) {
  .selection-container {
    background-color: var(--van-gray-9);
  }

  .search-container {
    background-color: var(--van-gray-8);
  }

  .list-container {
    background-color: var(--van-gray-8);
  }

  .school-item {
    background-color: var(--van-gray-8);
  }

  .school-item:active {
    background-color: var(--van-gray-7);
  }

  :deep(.van-cell__title) {
    color: var(--van-white);
  }

  :deep(.van-cell__label) {
    color: var(--van-gray-3);
  }

  .empty-state-icon {
    color: var(--van-gray-6);
  }

  .empty-state-text {
    color: var(--van-gray-3);
  }
}

/* 状态栏适配 */
@media (prefers-color-scheme: light) {
  :root {
    --van-nav-bar-background-color: var(--van-white);
    --van-nav-bar-title-color: var(--van-black);
    --van-nav-bar-text-color: var(--van-black);
  }
}

@media (prefers-color-scheme: dark) {
  :root {
    --van-nav-bar-background-color: var(--van-gray-8);
    --van-nav-bar-title-color: var(--van-white);
    --van-nav-bar-text-color: var(--van-white);
  }
}
</style>
