<template>
  <div class="min-h-screen bg-[#f7f8fa] pb-[100px]">
    <!-- 导航栏 -->
    <van-nav-bar title="开单收银" left-arrow @click-left="onClickLeft" class="sticky top-0 z-10" />

    <div class="p-3 space-y-3">
      <!-- 客户信息卡片 -->
      <div class="bg-[#f2eefc] rounded-xl p-4 relative">
        <div class="space-y-3 pr-8">
          <div class="flex items-center text-sm">
            <span class="text-[#646566] w-[72px] shrink-0">客户</span>
            <span class="font-medium text-[#323233]">{{ clientInfo.name }} &nbsp; {{ clientInfo.phone }}</span>
          </div>
          <div class="flex items-start text-sm">
            <span class="text-[#646566] w-[72px] shrink-0 mt-0.5">绑定技师</span>
            <div class="flex-1 flex items-center justify-between">
              <span class="font-medium text-[#323233] leading-5">{{ clientInfo.technician }}</span>
              <van-icon name="arrow" class="text-gray-400 ml-1 shrink-0" />
            </div>
          </div>
        </div>
        <!-- 右侧关闭按钮 -->
        <div
          class="absolute top-4 right-4 bg-[#dbd6eb] rounded-full w-6 h-6 flex items-center justify-center cursor-pointer"
        >
          <van-icon name="cross" size="14" class="text-[#8e8e93]" />
        </div>
      </div>

      <!-- 消费项目 -->
      <div class="bg-white rounded-xl p-4 shadow-sm space-y-4">
        <div class="flex items-center space-x-1">
          <div class="w-1 h-4 bg-[#ff4d4f] rounded-full"></div>
          <span class="text-base font-medium text-[#323233]">消费项目</span>
        </div>

        <div
          v-for="(item, index) in consumptionItems"
          :key="item.id"
          class="border border-gray-100 rounded-xl p-3 space-y-4"
        >
          <div class="flex justify-between items-start">
            <div class="flex space-x-3">
              <div
                class="w-[60px] h-[60px] bg-[#fdf2e8] rounded-lg flex items-center justify-center relative overflow-hidden"
              >
                <div
                  v-if="item.id === 1"
                  class="w-full h-full flex items-center justify-center bg-[#fbc47c] text-white font-medium text-xl"
                >
                  L
                </div>
                <div v-else class="w-full h-full flex items-center justify-center bg-[#ffccc7] text-[#ff4d4f] text-2xl">
                  %
                </div>
              </div>
              <div>
                <div class="text-base font-medium text-[#323233]">{{ item.title }}</div>
                <div class="text-xs text-gray-400 mt-1">{{ item.type }}</div>
              </div>
            </div>
            <div class="text-right">
              <div class="flex items-center justify-end space-x-1">
                <span class="text-lg font-medium text-[#ff4d4f]">¥{{ item.price.toFixed(2) }}</span>
                <van-icon name="edit" class="text-gray-400" />
              </div>
              <div class="text-xs text-gray-400 line-through">原价 {{ item.originalPrice.toFixed(2) }}</div>
            </div>
          </div>

          <!-- 数量选择 -->
          <div class="flex justify-between items-center text-sm">
            <span class="text-[#323233]">数量</span>
            <van-stepper v-model="item.count" theme="round" button-size="22" disable-input />
          </div>

          <!-- 卡项选择 -->
          <div class="flex justify-between items-center text-sm border-t border-gray-50 pt-3">
            <span class="text-[#323233]">卡项</span>
            <div class="flex items-center text-gray-400">
              <span :class="{ 'text-[#323233]': item.cardOption !== '卡项名称' }">{{ item.cardOption }}</span>
              <van-icon name="arrow" />
            </div>
          </div>

          <!-- 销售人员 -->
          <div class="flex justify-between items-start text-sm border-t border-gray-50 pt-3">
            <span class="text-[#323233] shrink-0 w-12">销售</span>
            <div class="flex items-center text-right overflow-hidden">
              <span class="truncate text-gray-400" :class="{ 'text-[#323233]': item.sales !== '请选择销售' }">{{
                item.sales
              }}</span>
              <van-icon name="arrow" class="shrink-0" />
            </div>
          </div>

          <!-- 小计 -->
          <div class="flex justify-between items-center pt-3 border-t border-gray-50">
            <div class="text-sm">
              <span class="text-gray-500">小计:</span>
              <span class="text-[#ff4d4f] font-medium ml-1">¥{{ (item.price * item.count).toFixed(2) }}</span>
            </div>
            <span class="text-xs text-gray-300 cursor-pointer" @click="handleDeleteItem(consumptionItems, index)"
              >删除</span
            >
          </div>
        </div>

        <!-- 添加按钮 -->
        <div
          class="flex items-center justify-center space-x-1 text-[#ff4d4f] cursor-pointer pt-2"
          @click="handleAddConsumption"
        >
          <van-icon name="plus" />
          <span class="text-sm font-medium">添加商品/服务</span>
        </div>
      </div>

      <!-- 赠送项目 -->
      <div class="bg-white rounded-xl p-4 shadow-sm space-y-4">
        <div class="flex items-center space-x-1">
          <div class="w-1 h-4 bg-[#ff4d4f] rounded-full"></div>
          <span class="text-base font-medium text-[#323233]">赠送项目</span>
        </div>

        <div
          v-for="(item, index) in complimentaryItems"
          :key="item.id"
          class="border border-gray-100 rounded-xl p-3 space-y-4"
        >
          <div class="flex space-x-3">
            <div class="w-[60px] h-[60px] bg-gray-100 rounded-lg overflow-hidden shrink-0">
              <img src="https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg" class="w-full h-full object-cover" />
            </div>
            <div class="flex-1">
              <div class="flex items-center space-x-1">
                <span class="bg-[#ff4d4f] text-white text-[10px] px-1 rounded">赠</span>
                <span class="text-base font-medium text-[#323233]">{{ item.title }}</span>
              </div>
              <div class="text-xs text-gray-400 mt-1">{{ item.type }}</div>
            </div>
          </div>

          <div class="flex justify-between items-center text-sm">
            <span class="text-[#323233]">数量</span>
            <van-stepper v-model="item.count" theme="round" button-size="22" disable-input />
          </div>

          <div class="flex justify-between items-center text-sm border-t border-gray-50 pt-3">
            <span class="text-[#323233]">有效期</span>
            <div class="flex items-center text-gray-400">
              <span>{{ item.validity }}</span>
              <van-icon name="arrow" />
            </div>
          </div>

          <div class="flex justify-end pt-2">
            <span class="text-xs text-gray-300 cursor-pointer" @click="handleDeleteItem(complimentaryItems, index)"
              >删除</span
            >
          </div>
        </div>

        <!-- 添加按钮 -->
        <div
          class="flex items-center justify-center space-x-1 text-[#ff4d4f] cursor-pointer pt-2"
          @click="handleAddComplimentary"
        >
          <van-icon name="plus" />
          <span class="text-sm font-medium">添加赠品</span>
        </div>
      </div>

      <!-- 订单信息 -->
      <div class="bg-white rounded-xl p-4 shadow-sm space-y-4">
        <div class="flex items-center space-x-1">
          <div class="w-1 h-4 bg-[#ff4d4f] rounded-full"></div>
          <span class="text-base font-medium text-[#323233]">订单信息</span>
        </div>
        <div class="bg-white">
          <van-field v-model="orderNote" rows="1" autosize type="textarea" placeholder="请输入订单备注" class="!p-0" />
        </div>
      </div>
    </div>

    <!-- 底部结算栏 -->
    <div
      class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 pb-safe flex items-center justify-between z-20"
    >
      <div class="flex-1">
        <div class="flex items-baseline">
          <span class="text-sm font-medium text-[#323233]">合计:</span>
          <span class="text-xl font-medium text-[#ff4d4f] ml-1">¥{{ totalPrice.toFixed(2) }}</span>
        </div>
        <div class="text-[10px] text-gray-400 mt-0.5">共优惠：¥{{ discountAmount.toFixed(2) }}</div>
      </div>
      <div class="flex gap-2">
        <van-button size="small" class="w-16 !border-gray-200 !text-[#323233] !rounded-full">欠款</van-button>
        <van-button size="small" class="w-16 !border-[#9254de] !text-[#9254de] !rounded-full">挂单</van-button>
        <van-button type="primary" size="small" class="w-24 !bg-[#722ed1] !border-none !rounded-full">收款</van-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// 客户信息
const clientInfo = ref({
  name: '张晓嘉',
  phone: '18740875382',
  technician: '王风、李隼、王佳、刘迪迪',
});

// 消费项目
const consumptionItems = ref([
  {
    id: 1,
    title: '总监洗剪吹',
    type: '次卡',
    price: 1920.0,
    originalPrice: 2400.0,
    count: 1,
    cardOption: '3张卡项可选',
    sales: '赵娴; 隗骏; 金洪; 孙苹茹; 赵...',
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg', // Placeholder
  },
  {
    id: 2,
    title: '服务9折卡',
    type: '折扣卡',
    price: 699.0,
    originalPrice: 699.0,
    count: 1,
    cardOption: '卡项名称',
    sales: '请选择销售',
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg', // Placeholder
  },
]);

// 赠送项目
const complimentaryItems = ref([
  {
    id: 1,
    title: '剃须服务',
    type: '基础版',
    count: 1,
    validity: '请选择',
    image: 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg', // Placeholder
  },
]);

// 订单备注
const orderNote = ref('');

// 计算属性
const totalPrice = computed(() => {
  const consumptionTotal = consumptionItems.value.reduce((sum, item) => sum + item.price * item.count, 0);
  return consumptionTotal;
});

const discountAmount = computed(() => {
  const originalTotal = consumptionItems.value.reduce((sum, item) => sum + item.originalPrice * item.count, 0);
  return originalTotal - totalPrice.value;
});

const onClickLeft = () => {
  router.back();
};

const handleAddConsumption = () => {
  // Add logic
};

const handleAddComplimentary = () => {
  // Add logic
};

const handleDeleteItem = (list: any[], index: number) => {
  list.splice(index, 1);
};
</script>

<style scoped>
:deep(.van-nav-bar) {
  --van-nav-bar-background: white;
  --van-nav-bar-title-text-color: #323233;
  --van-nav-bar-title-font-size: 17px;
}

:deep(.van-nav-bar .van-icon) {
  color: #323233;
}

:deep(.van-stepper__minus),
:deep(.van-stepper__plus) {
  background-color: transparent;
  border: 1px solid #ebedf0;
  color: #9254de;
}

:deep(.van-stepper__plus) {
  background-color: transparent;
  border-color: #9254de;
}

/* 适配底部安全距离 */
.pb-safe {
  padding-bottom: calc(constant(safe-area-inset-bottom) + 8px);
  padding-bottom: calc(env(safe-area-inset-bottom) + 8px);
}
</style>
