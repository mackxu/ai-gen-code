<template>
  <div class="flex flex-col h-screen bg-white">
    <!-- Header Search Bar -->
    <div class="px-3 py-2 border-b border-black/5 shrink-0">
      <div class="bg-gray-100 h-9 rounded-md flex items-center justify-center gap-1">
        <van-icon name="search" color="#bcbec0" size="16" />
        <span class="text-gray-400 text-sm">搜索</span>
      </div>
    </div>

    <div class="flex flex-1 overflow-hidden">
      <!-- Sidebar Navigation -->
      <div class="w-[90px] h-full overflow-y-auto bg-gray-50">
        <div
          v-for="(cat, index) in categories"
          :key="index"
          @click="activeCategory = index"
          :class="[
            'relative h-[50px] flex items-center px-3 text-sm transition-colors cursor-pointer',
            activeCategory === index ? 'bg-white text-violet-500 font-medium' : 'text-gray-700',
          ]"
        >
          <!-- Active Indicator -->
          <div
            v-if="activeCategory === index"
            class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-violet-500 rounded-r"
          ></div>

          <span class="truncate">{{ cat.text }}</span>

          <!-- Category Badge -->
          <div
            v-if="cat.badge"
            class="absolute top-2 right-1 px-1 min-w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-medium"
          >
            {{ cat.badge }}
          </div>
        </div>
        <!-- Spacer for the bottom -->
        <div class="h-20"></div>
      </div>

      <!-- Product List -->
      <div class="flex-1 overflow-y-auto pt-2 pb-safe bg-white">
        <div v-for="item in products" :key="item.id" class="flex p-3 gap-3 items-center">
          <!-- Product Image -->
          <div class="w-18 h-18 rounded-sm overflow-hidden shrink-0 border border-black/5">
            <img :src="item.image" class="w-full h-full object-cover" />
          </div>

          <!-- Product Info -->
          <div class="flex-1 flex flex-col justify-between h-18">
            <div>
              <div class="text-sm font-medium text-gray-900 line-clamp-1 leading-5">
                {{ item.title }}
              </div>
              <div class="text-xs text-gray-500 mt-0.5 leading-4">
                {{ item.desc }}
              </div>
            </div>

            <div class="flex justify-between items-center">
              <!-- Price -->
              <div class="text-orange-600 font-medium flex items-baseline">
                <span class="text-[8px] mr-0.5 leading-4">¥</span>
                <span class="text-sm leading-5">{{ item.price }}</span>
              </div>

              <!-- Actions -->
              <div class="flex items-center">
                <!-- Add Icon -->
                <div
                  v-if="item.type === 'add'"
                  class="w-5.5 h-5.5 bg-violet-500 rounded flex items-center justify-center shadow-xs active:opacity-80"
                >
                  <van-icon name="plus" color="#fff" size="14" />
                </div>

                <!-- Spec Selection Button -->
                <div v-else-if="item.type === 'spec'" class="relative">
                  <div
                    class="bg-linear-to-r from-violet-400 to-violet-500 text-white text-xs px-1.5 py-0.5 rounded font-medium active:opacity-80 shadow-xs"
                  >
                    选规格
                  </div>
                  <!-- Spec Badge -->
                  <div
                    v-if="item.badge"
                    class="absolute -top-1.5 -right-1.5 px-1 min-w-3.5 h-3.5 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-medium border border-white"
                  >
                    {{ item.badge }}
                  </div>
                </div>

                <!-- Stepper -->
                <div
                  v-else-if="item.type === 'stepper'"
                  class="flex items-center bg-gray-50 rounded overflow-hidden"
                >
                  <div class="w-5.5 h-5.5 flex items-center justify-center active:bg-black/5">
                    <van-icon name="minus" color="#bcbec0" size="12" />
                  </div>
                  <div class="w-8.5 text-center text-sm font-medium text-gray-900">
                    {{ item.count }}
                  </div>
                  <div class="w-5.5 h-5.5 flex items-center justify-center active:bg-black/5">
                    <van-icon name="plus" color="#bcbec0" size="12" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Spacer -->
        <div class="h-10"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const searchValue = ref('');
const activeCategory = ref(1);

const categories = [
  { text: '全部' },
  { text: '常用服务', badge: 3 },
  { text: '新品' },
  { text: '热卖' },
  { text: '养发' },
  { text: '护发', badge: 2 },
  { text: '护理头皮' },
  { text: '精油' },
];

const products = [
  {
    id: 1,
    title: '水肌美玻尿酸补水保湿…',
    desc: '常规型',
    price: '29.90',
    image: 'https://www.figma.com/api/mcp/asset/16680259-b8c1-46d4-831e-5a28f22c1de5',
    type: 'add',
  },
  {
    id: 2,
    title: '女士一次性造型',
    desc: '常规型',
    price: '59.90-129.90',
    image: 'https://www.figma.com/api/mcp/asset/2295f429-8a8f-44b9-9ac2-0112273e11ac',
    type: 'spec',
  },
  {
    id: 3,
    title: '精品男士脸部护肤',
    desc: '常规型',
    price: '49.90-128.90',
    image: 'https://www.figma.com/api/mcp/asset/b4bd19b3-b1fc-4d78-b3b9-52f887d5e136',
    type: 'spec',
    badge: 2,
  },
  {
    id: 4,
    title: '洗发、自助吹发',
    desc: '常规型',
    price: '39.00',
    image: 'https://www.figma.com/api/mcp/asset/1a351994-8e6d-4da8-912a-0325d25ca351',
    type: 'stepper',
    count: 1,
  },
  {
    id: 5,
    title: '头发精品护理',
    desc: '常规型',
    price: '99.00',
    image: 'https://www.figma.com/api/mcp/asset/45f4d5db-c245-430e-816a-1ad760b0dc89',
    type: 'add',
  },
  {
    id: 6,
    title: '男士头皮按摩',
    desc: '常规型',
    price: '49.00-99.00',
    image: 'https://www.figma.com/api/mcp/asset/ee5ff1c0-43c4-4917-8c7e-81c2046e96f2',
    type: 'spec',
  },
  {
    id: 7,
    title: '总监洗剪吹',
    desc: '常规型',
    price: '149.00',
    image: 'https://www.figma.com/api/mcp/asset/05b2a979-6aa5-4b8f-b82d-712037f51bde',
    type: 'stepper',
    count: 1,
  },
];
</script>

<style scoped>
/* Mobile scroll behavior */
.overflow-y-auto {
  -webkit-overflow-scrolling: touch;
}
</style>
