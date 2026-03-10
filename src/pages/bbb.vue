<template>
  <div class="flex flex-col h-screen overflow-hidden bg-white">
    <!-- 顶部搜索栏 -->
    <header class="px-4 py-2 shrink-0">
      <van-search
        v-model="searchValue"
        placeholder="搜索"
        shape="round"
        background="transparent"
        class="!p-0"
      />
    </header>

    <!-- 主体内容 -->
    <main class="flex flex-1 min-h-0 overflow-hidden">
      <!-- 左侧导航 -->
      <nav class="w-[100px] h-full overflow-y-auto bg-gray-50 border-r border-gray-100">
        <van-sidebar v-model="activeCategory" class="w-full !bg-transparent">
          <van-sidebar-item
            v-for="(item, index) in categories"
            :key="index"
            :title="item.title"
            :badge="item.badge"
            class="!bg-transparent !py-4 text-sm"
          />
        </van-sidebar>
      </nav>

      <!-- 右侧商品列表 -->
      <section class="flex-1 h-full overflow-y-auto px-3 py-2 scroll-smooth">
        <article
          v-for="item in products"
          :key="item.id"
          class="flex gap-3 mb-6 last:mb-2"
        >
          <!-- 商品图片 -->
          <div class="shrink-0">
            <van-image
              width="90"
              height="90"
              radius="8"
              fit="cover"
              :src="item.image"
              loading-icon="photo-o"
            />
          </div>

          <!-- 商品详情 -->
          <div class="flex flex-col flex-1 justify-between py-0.5 min-w-0">
            <div>
              <h3 class="text-[15px] font-medium text-gray-800 truncate leading-tight">
                {{ item.title }}
              </h3>
              <p class="mt-1 text-xs text-gray-400">{{ item.desc }}</p>
            </div>

            <div class="flex items-end justify-between">
              <!-- 价格展示 -->
              <div class="mb-1 font-medium leading-none text-[#ff5c28]">
                <span class="text-[11px]">¥</span>
                <span class="text-sm">{{ item.price }}</span>
              </div>

              <!-- 操作区 -->
              <div class="flex items-center">
                <!-- 加号按钮 -->
                <button
                  v-if="item.type === 'add'"
                  class="flex items-center justify-center w-6 h-6 text-white rounded-md bg-[#8c66ff] active:opacity-80 transition-opacity"
                  aria-label="添加"
                >
                  <van-icon name="plus" size="14" />
                </button>

                <!-- 选规格按钮 -->
                <div v-if="item.type === 'spec'" class="relative">
                  <button
                    class="bg-[#8c66ff] text-white text-[12px] px-2.5 py-1 rounded-[6px] leading-none active:opacity-80 transition-opacity"
                  >
                    选规格
                  </button>
                  <span
                    v-if="item.badge"
                    class="absolute -top-1.5 -right-1.5 min-w-[14px] h-[14px] bg-[#ff4d4f] text-white text-[9px] rounded-full flex items-center justify-center px-0.5 border border-white"
                  >
                    {{ item.badge }}
                  </span>
                </div>

                <!-- 步进器 -->
                <div v-if="item.type === 'stepper'" class="flex items-center gap-3">
                  <button
                    class="flex items-center justify-center w-6 h-6 border border-gray-200 rounded text-gray-400 active:bg-gray-50"
                  >
                    <van-icon name="minus" size="12" />
                  </button>
                  <span class="text-sm font-medium text-gray-900">{{ item.count }}</span>
                  <button
                    class="flex items-center justify-center w-6 h-6 text-white rounded bg-[#8c66ff] active:opacity-80"
                  >
                    <van-icon name="plus" size="12" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// 搜索关键词
const searchValue = ref('');

// 侧边栏当前选中项
const activeCategory = ref(1);

// 分类数据
const categories = [
  { title: '全部', badge: '' },
  { title: '常用服务', badge: '3' },
  { title: '新品', badge: '' },
  { title: '热卖', badge: '' },
  { title: '养发', badge: '' },
  { title: '护发', badge: '2' },
  { title: '护理头皮', badge: '' },
  { title: '精油', badge: '' },
];

// 商品列表数据
const products = ref([
  {
    id: 1,
    title: '水肌美玻尿酸补水保湿...',
    desc: '常规型',
    price: '29.90',
    type: 'add',
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg',
  },
  {
    id: 2,
    title: '女士一次性造型',
    desc: '常规型',
    price: '59.90-129.90',
    type: 'spec',
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg',
  },
  {
    id: 3,
    title: '精品男士脸部护肤',
    desc: '常规型',
    price: '49.90-128.90',
    type: 'spec',
    badge: '2',
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg',
  },
  {
    id: 4,
    title: '洗发、自助吹发',
    desc: '常规型',
    price: '39.00',
    type: 'stepper',
    count: 1,
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg',
  },
  {
    id: 5,
    title: '头发精品护理',
    desc: '常规型',
    price: '99.00',
    type: 'add',
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg',
  },
  {
    id: 6,
    title: '男士头皮按摩',
    desc: '常规型',
    price: '49.00-99.00',
    type: 'spec',
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg',
  },
  {
    id: 7,
    title: '总监洗剪吹',
    desc: '常规型',
    price: '149.00',
    type: 'stepper',
    count: 1,
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg',
  },
]);
</script>

<style scoped>
/* 覆盖 Vant 侧边栏选中样式 - 使用 standard CSS 以避免 Tailwind v4 @apply 编译限制 */
:deep(.van-sidebar-item--select) {
  color: #8c66ff;
  font-weight: 700;
}
:deep(.van-sidebar-item--select::before) {
  background-color: #8c66ff;
  width: 4px;
  height: 16px;
}

/* 调整搜索框样式以匹配设计稿 */
:deep(.van-search__content) {
  background-color: #f2f3f5 !important;
}
</style>
