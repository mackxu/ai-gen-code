<script setup lang="ts">
import { ref, shallowRef, onMounted, onUnmounted, nextTick, watch } from 'vue';
import * as echarts from 'echarts';
import type { ECharts } from 'echarts';

// Tabs
const activeTab = ref(1);

// Chart
const chartRef = ref<HTMLElement | null>(null);
const chartInstance = shallowRef<ECharts | null>(null);

const chartData = [
  { value: 20.9, name: '销售提成' },
  { value: 19.8, name: '劳动提成' },
  { value: 24.3, name: '耗卡提成' },
  { value: 21.8, name: '门店总提成' },
  { value: 13.2, name: '奖金' },
];

const chartColors = ['#8459FF', '#FE79EC', '#FE1D66', '#FFB4A2', '#E89B1B'];

const initChart = () => {
  if (!chartRef.value) return;
  
  if (chartInstance.value) {
    chartInstance.value.dispose();
  }

  chartInstance.value = echarts.init(chartRef.value);
  
  const option = {
    color: chartColors,
    series: [
      {
        name: '提成分类',
        type: 'pie',
        radius: ['50%', '75%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: true,
        label: {
          show: true,
          position: 'outside',
          formatter: '{d}%\n{b}',
          color: '#414243',
          fontSize: 12,
          lineHeight: 16,
        },
        labelLine: {
          show: true,
          length: 15,
          length2: 10,
          smooth: true,
          lineStyle: {
            width: 1
          }
        },
        data: chartData,
      }
    ]
  };
  
  chartInstance.value.setOption(option);
};

// Handle tab click instead of watching reactive state
const onTabClick = ({ name }: { name: number | string }) => {
  if (name === 1) {
    nextTick(() => {
      // Small delay to ensure the tab transition has progressed enough for correct container dimensions
      setTimeout(initChart, 100);
    });
  }
};

const handleResize = () => {
  chartInstance.value?.resize();
};


onMounted(() => {
  nextTick(() => {
    initChart();
  });
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  chartInstance.value?.dispose();
  window.removeEventListener('resize', handleResize);
});

// Mock Data
const employee = {
  name: '李梓发',
  title: '资深理发师',
  phone: '157 3898 8740',
  avatar: 'https://www.figma.com/api/mcp/asset/e788602b-efc7-4022-87f0-bf2a66eb13e7',
  performance: '5323.23',
  commission: '87698.98'
};

const commissionItems = [
  { label: '销售提成(元)', value: '487.81' },
  { label: '劳动提成(元)', value: '461.47' },
  { label: '耗卡提成(元)', value: '565.40' },
  { label: '门店总提成(元)', value: '508.17' },
  { label: '奖金(元)', value: '303.32' },
];

const onClickLeft = () => {
  history.back();
};
</script>

<template>
  <div class="min-h-screen relative pb-safe overflow-x-hidden page-bg">
    <!-- Navbar -->
    <van-nav-bar
      title="员工业绩"
      left-arrow
      @click-left="onClickLeft"
      fixed
      placeholder
      :border="false"
      class="nav-transparent"
    />

    <main class="relative z-10 p-3 flex flex-col gap-2">
      <!-- Employee Info Card -->
      <div class="bg-white rounded-lg p-3 flex flex-col gap-3 shadow-sm">
        <div class="flex items-center gap-3">
          <img :src="employee.avatar" alt="Avatar" class="w-12 h-12 rounded-full object-cover" />
          <div class="flex flex-col gap-1">
            <div class="flex items-center gap-1">
              <span class="text-base font-medium text-[#1a1d1e]">{{ employee.name }}</span>
              <span class="bg-[#f2eeff] text-[#8459ff] text-xs px-1.5 py-0.5 rounded-[4px]">
                {{ employee.title }}
              </span>
            </div>
            <span class="text-sm text-[#1a1d1e]">{{ employee.phone }}</span>
          </div>
        </div>
        
        <div class="flex gap-2">
          <div class="flex-1 bg-[#fafafa] p-3 rounded-[4px] flex flex-col gap-1">
            <span class="text-sm text-[#414243]">业绩(元)</span>
            <span class="text-xl font-medium text-[#1a1d1e]">{{ employee.performance }}</span>
          </div>
          <div class="flex-1 bg-[#fafafa] p-3 rounded-[4px] flex flex-col gap-1">
            <span class="text-sm text-[#414243]">提成(元)</span>
            <span class="text-xl font-medium text-[#1a1d1e]">{{ employee.commission }}</span>
          </div>
        </div>
      </div>

      <!-- Tabs Card -->
      <div class="bg-white rounded-lg overflow-hidden shadow-sm">
        <van-tabs 
          v-model:active="activeTab" 
          color="#8459FF" 
          title-active-color="#1a1d1e"
          :lazy-render="false"
          @click-tab="onTabClick"
          class="custom-tabs"
        >
          <van-tab title="业绩分类">
            <div class="p-4 text-center text-gray-400 text-sm">
              业绩分类暂无数据
            </div>
          </van-tab>
          <van-tab title="提成分类">
            <div class="flex flex-col">
              <!-- Donut Chart -->
              <div class="h-[214px] w-full flex items-center justify-center">
                <div ref="chartRef" class="w-full h-full"></div>
              </div>

              <!-- Details Grid -->
              <div class="grid grid-cols-2 border-t-[0.5px] border-[#eaecee]">
                <div 
                  v-for="(item, index) in commissionItems" 
                  :key="index"
                  class="px-3 py-[12px] flex flex-col gap-[6px] border-b-[0.5px] border-[#eaecee]"
                  :class="[
                    index % 2 === 0 ? 'border-r-[0.5px]' : ''
                  ]"
                >
                  <span class="text-[12px] leading-[16px] text-[#414243]">{{ item.label }}</span>
                  <span class="text-[18px] leading-[26px] font-medium text-[#1a1d1e]">{{ item.value }}</span>
                </div>
                <!-- Empty cell to fill grid -->
                <div v-if="commissionItems.length % 2 !== 0" class="px-3 py-[12px] border-b-[0.5px] border-[#eaecee]"></div>
              </div>
            </div>
          </van-tab>
        </van-tabs>
      </div>
    </main>
  </div>
</template>

<style scoped>
.page-bg {
  background: linear-gradient(180deg, #f2eeff 0%, #f1f3f5 66.93%, #f2eeff 100%);
}

.nav-transparent {
  background: transparent !important;
}

:deep(.van-nav-bar__title) {
  font-weight: 500;
  color: #1a1d1e;
}

/* Custom Tabs Styling */
:deep(.van-tabs__wrap) {
  height: 48px;
}

:deep(.van-tab) {
  font-size: 16px;
  font-weight: 400;
  color: #262626;
  background-color: #f6f6f6;
}

:deep(.van-tab--active) {
  font-weight: 500;
  background-color: #ffffff;
}

:deep(.van-tabs__nav) {
  background-color: #f6f6f6;
  padding-bottom: 0;
}

:deep(.van-tabs__line) {
  display: none;
}
</style>
