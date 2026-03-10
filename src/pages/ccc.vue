<script setup lang="ts">
import { ref } from 'vue'

// Mock data for the checkout page
const customer = ref({
  name: '张晓嘉',
  phone: '18740875382',
  technicians: ['王风', '李隼', '王佳', '刘迪迪']
})

const consumptionItems = ref([
  {
    id: 1,
    name: '总监洗剪吹',
    type: '次卡',
    price: 1920.00,
    originalPrice: 2400.00,
    quantity: 1,
    cardOption: '3张卡项可选',
    sales: '赵娴；隗骏；金洪；孙苹茹；赵…',
    image: 'https://www.figma.com/api/mcp/asset/ecef197a-059f-4f82-86a9-f3478698460c'
  },
  {
    id: 2,
    name: '服务9折卡',
    type: '折扣卡',
    price: 699.00,
    originalPrice: 699.00,
    quantity: 1,
    cardOption: '卡项名称',
    sales: '请选择销售',
    image: 'https://www.figma.com/api/mcp/asset/a1b0a693-1f0d-444b-8c74-234fa6efbb79'
  }
])

const giftItems = ref([
  {
    id: 3,
    name: '剃须服务',
    type: '基础版',
    quantity: 1,
    validity: '请选择',
    image: 'https://www.figma.com/api/mcp/asset/3d270645-d6a5-497c-9518-654b4a02c52c'
  }
])

const orderNote = ref('')

const totalAmount = 2619.00
const totalDiscount = 480.00

const onAddService = () => {
  console.log('Add service')
}

const onAddGift = () => {
  console.log('Add gift')
}

const onDeleteItem = (id: number) => {
  console.log('Delete item', id)
}

const onArrears = () => {
  console.log('Arrears')
}

const onPending = () => {
  console.log('Pending')
}

const onCollect = () => {
  console.log('Collect')
}
</script>

<template>
  <div class="min-h-screen bg-[#f6f6f6] pb-32">
    <!-- Header Background Gradient -->
    <div class="h-44 bg-gradient-to-b from-[#f2eeff] to-[#f6f6f6] absolute top-0 left-0 right-0 z-0"></div>

    <div class="relative z-10 px-4 pt-4">
      <!-- Customer Info Section -->
      <div class="bg-white rounded-xl p-4 mb-3 shadow-sm">
        <div class="flex justify-between items-center mb-4">
          <div class="flex items-center gap-2">
            <span class="text-sm text-[#262626]">客户</span>
            <span class="text-sm font-medium text-[#262626] ml-auto">{{ customer.name }} {{ customer.phone }}</span>
          </div>
          <van-icon name="clear" color="#8c8c8c" size="20" />
        </div>
        <div class="flex justify-between items-start">
          <span class="text-sm text-[#262626]">绑定技师</span>
          <div class="flex items-center gap-1 max-w-[220px]">
            <span class="text-sm font-medium text-[#262626] text-right truncate">
              {{ customer.technicians.join('、') }}
            </span>
            <van-icon name="arrow" color="#bfbfbf" />
          </div>
        </div>
      </div>

      <!-- Consumption Items Section -->
      <div class="bg-white rounded-xl p-4 mb-3 shadow-sm">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-1 h-4 bg-gradient-to-t from-[#f63] to-[#f96] rounded-sm"></div>
          <span class="text-base font-medium text-[#262626]">消费项目</span>
        </div>

        <div v-for="item in consumptionItems" :key="item.id" class="border border-[#f0f0f0] rounded-lg p-3 mb-4">
          <div class="flex gap-3 mb-4">
            <van-image :src="item.image" width="48" height="48" radius="4" />
            <div class="flex-1">
              <div class="flex justify-between items-start">
                <span class="text-base font-medium text-[#262626]">{{ item.name }}</span>
                <div class="text-right">
                  <div class="flex items-center justify-end gap-1">
                    <span class="text-[10px] text-[#ff3140] mt-1">¥</span>
                    <span class="text-sm font-medium text-[#ff3140]">{{ item.price.toFixed(2) }}</span>
                    <van-icon name="edit" color="#8c8c8c" size="14" class="ml-1" />
                  </div>
                  <div v-if="item.originalPrice > item.price" class="text-xs text-[#8c8c8c] line-through">
                    原价 {{ item.originalPrice.toFixed(2) }}
                  </div>
                </div>
              </div>
              <div class="text-[13px] text-[#8c8c8c] mt-0.5">{{ item.type }}</div>
            </div>
          </div>

          <div class="space-y-4">
            <div class="flex justify-between items-center">
              <span class="text-sm text-[#262626]">数量</span>
              <van-stepper v-model="item.quantity" theme="round" button-size="22" disable-input />
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-[#262626]">卡项</span>
              <div class="flex items-center gap-1">
                <span class="text-sm font-medium text-[#8c8c8c]">{{ item.cardOption }}</span>
                <van-icon name="arrow" color="#bfbfbf" />
              </div>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-[#262626]">销售</span>
              <div class="flex items-center gap-1 max-w-[220px]">
                <span class="text-sm font-medium text-right truncate" :class="item.sales === '请选择销售' ? 'text-[#8c8c8c]' : 'text-[#262626]'">
                  {{ item.sales }}
                </span>
                <van-icon name="arrow" color="#bfbfbf" />
              </div>
            </div>
          </div>

          <div class="flex justify-between items-center mt-4 pt-3 border-t border-[#f0f0f0]">
            <div class="flex items-baseline gap-1">
              <span class="text-sm text-[#262626]">小记:</span>
              <span class="text-[10px] text-[#f63]">¥</span>
              <span class="text-base font-medium text-[#f63]">{{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
            <span class="text-xs text-[#8c8c8c]" @click="onDeleteItem(item.id)">删除</span>
          </div>
        </div>

        <!-- Add Button -->
        <div class="flex justify-center py-2" @click="onAddService">
          <div class="flex items-center gap-1 text-[#f63] text-sm font-medium border border-dashed border-[#f63] px-6 py-2 rounded-full">
            <van-icon name="plus" />
            <span>添加商品/服务</span>
          </div>
        </div>
      </div>

      <!-- Gift Items Section -->
      <div class="bg-white rounded-xl p-4 mb-3 shadow-sm">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-1 h-4 bg-gradient-to-t from-[#f63] to-[#f96] rounded-sm"></div>
          <span class="text-base font-medium text-[#262626]">赠送项目</span>
        </div>

        <div v-for="item in giftItems" :key="item.id" class="border border-[#f0f0f0] rounded-lg p-3 mb-4">
          <div class="flex gap-3 mb-4">
            <van-image :src="item.image" width="48" height="48" radius="4" />
            <div class="flex-1">
              <div class="flex items-center gap-1">
                <span class="bg-[#f63] text-white text-[10px] px-1 rounded-sm">赠</span>
                <span class="text-base font-medium text-[#262626]">{{ item.name }}</span>
              </div>
              <div class="text-[13px] text-[#8c8c8c] mt-0.5">{{ item.type }}</div>
            </div>
          </div>

          <div class="space-y-4">
            <div class="flex justify-between items-center">
              <span class="text-sm text-[#262626]">数量</span>
              <van-stepper v-model="item.quantity" theme="round" button-size="22" disable-input />
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-[#262626]">有效期</span>
              <div class="flex items-center gap-1">
                <span class="text-sm font-medium text-[#8c8c8c]">{{ item.validity }}</span>
                <van-icon name="arrow" color="#bfbfbf" />
              </div>
            </div>
          </div>

          <div class="flex justify-end mt-4 pt-3 border-t border-[#f0f0f0]">
            <span class="text-xs text-[#8c8c8c]" @click="onDeleteItem(item.id)">删除</span>
          </div>
        </div>

        <!-- Add Button -->
        <div class="flex justify-center py-2" @click="onAddGift">
          <div class="flex items-center gap-1 text-[#f63] text-sm font-medium border border-dashed border-[#f63] px-10 py-2 rounded-full">
            <van-icon name="plus" />
            <span>添加赠品</span>
          </div>
        </div>
      </div>

      <!-- Order Info Section -->
      <div class="bg-white rounded-xl p-4 mb-3 shadow-sm">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-1 h-4 bg-gradient-to-t from-[#f63] to-[#f96] rounded-sm"></div>
          <span class="text-base font-medium text-[#262626]">订单信息</span>
        </div>
        <van-field
          v-model="orderNote"
          rows="2"
          autosize
          type="textarea"
          placeholder="请输入订单备注"
          class="!p-0"
        />
      </div>
    </div>

    <!-- Bottom Action Bar -->
    <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-[#f0f0f0] px-4 pt-3 pb-8 z-50">
      <div class="flex justify-between items-center">
        <div>
          <div class="flex items-baseline gap-1">
            <span class="text-sm font-medium text-[#262626]">合计:</span>
            <span class="text-xs text-[#f63]">¥</span>
            <span class="text-xl font-semibold text-[#f63]">{{ totalAmount.toFixed(2) }}</span>
          </div>
          <div class="text-[12px] text-[#8c8c8c]">共优惠：¥{{ totalDiscount.toFixed(2) }}</div>
        </div>
        <div class="flex gap-2">
          <van-button round size="normal" class="!px-6 !border-[#bfbfbf] !text-[#1a1d1e]" @click="onArrears">欠款</van-button>
          <van-button round size="normal" class="!px-6 !text-[#8459ff] !border-[#8459ff]" plain @click="onPending">挂单</van-button>
          <van-button round size="normal" type="primary" class="!px-6 !bg-[#8459ff] !border-[#8459ff]" @click="onCollect">收款</van-button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Custom stepper styles to match design */
:deep(.van-stepper__minus), :deep(.van-stepper__plus) {
  background-color: transparent !important;
  color: #8459ff !important;
  border: 1px solid #8459ff !important;
}

:deep(.van-stepper__input) {
  background-color: transparent !important;
  color: #262626 !important;
  font-weight: 500;
}
</style>
