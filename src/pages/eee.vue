<script setup lang="ts">
import { ref, shallowRef, onMounted, onUnmounted, nextTick } from 'vue';
import * as echarts from 'echarts';
import type { ECharts } from 'echarts';

// Tabs & Segmented Control
const activeSegment = ref(0);
const activeAnalysisTab = ref(0);
const activeOverviewTab = ref(0);

// Overview Scroll
const overviewScrollRef = ref<HTMLElement | null>(null);
const scrollProgress = ref(0);

const handleOverviewScroll = () => {
  if (!overviewScrollRef.value) return;
  const { scrollLeft, scrollWidth, clientWidth } = overviewScrollRef.value;
  const max = scrollWidth - clientWidth;
  scrollProgress.value = max > 0 ? scrollLeft / max : 0;
};

// Charts Refs
const barChartRef = ref<HTMLElement | null>(null);
const lineChartRef = ref<HTMLElement | null>(null);
const donutChart1Ref = ref<HTMLElement | null>(null);
const donutChart2Ref = ref<HTMLElement | null>(null);

const chartInstances = shallowRef<ECharts[]>([]);

const initCharts = () => {
  // Stacked Bar Chart
  if (barChartRef.value) {
    const barChart = echarts.init(barChartRef.value);
    barChart.setOption({
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { bottom: '0', icon: 'rect', itemWidth: 12, itemHeight: 8 },
      grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
      xAxis: {
        type: 'category',
        data: ['9-01', '9-02', '9-03', '9-04', '9-05', '9-06', '9-07'],
        axisLine: { lineStyle: { color: '#EAECEE' } },
        axisLabel: { color: '#8A8C8E' },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: '#8A8C8E' },
        splitLine: { lineStyle: { type: 'dashed', color: '#EAECEE' } },
      },
      series: [
        {
          name: '持卡',
          type: 'bar',
          stack: 'total',
          color: '#8459FF',
          barWidth: '40%',
          data: [900, 950, 920, 930, 940, 960, 950],
        },
        { name: '非持卡', type: 'bar', stack: 'total', color: '#FE79EC', data: [800, 750, 830, 810, 820, 840, 860] },
      ],
    });
    chartInstances.value.push(barChart);
  }

  // Smooth Line Chart
  if (lineChartRef.value) {
    const lineChart = echarts.init(lineChartRef.value);
    lineChart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '10%', top: '15%', containLabel: true },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['9-01', '9-02', '9-03', '9-04', '9-05', '9-06', '9-07'],
        axisLine: { lineStyle: { color: '#EAECEE' } },
        axisLabel: { color: '#8A8C8E' },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: '#8A8C8E' },
        splitLine: { lineStyle: { type: 'dashed', color: '#EAECEE' } },
      },
      series: [
        {
          name: '成交金额',
          type: 'line',
          smooth: true,
          symbol: 'none',
          color: '#8459FF',
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(132, 89, 255, 0.2)' },
              { offset: 1, color: 'rgba(132, 89, 255, 0)' },
            ]),
          },
          data: [600, 550, 900, 700, 1100, 1000, 1400],
        },
      ],
    });
    chartInstances.value.push(lineChart);
  }

  // Donut Chart 1: Customer Source Channel
  if (donutChart1Ref.value) {
    const donut1 = echarts.init(donutChart1Ref.value);
    donut1.setOption({
      color: ['#8459FF', '#FE79EC'],
      series: [
        {
          type: 'pie',
          radius: ['50%', '75%'],
          avoidLabelOverlap: true,
          label: {
            show: true,
            position: 'outside',
            formatter: '{d}%\n{b}',
            fontSize: 12,
            color: '#414243',
          },
          labelLine: { show: true, length: 10, length2: 20 },
          data: [
            { value: 69.4, name: '线下' },
            { value: 30.6, name: '线上' },
          ],
        },
      ],
    });
    chartInstances.value.push(donut1);
  }

  // Donut Chart 2: Customer Type Share
  if (donutChart2Ref.value) {
    const donut2 = echarts.init(donutChart2Ref.value);
    donut2.setOption({
      color: ['#8459FF', '#FE79EC'],
      graphic: [
        {
          type: 'text',
          left: 'center',
          top: 'center',
          style: {
            text: '148',
            textAlign: 'center',
            fill: '#1A1D1E',
            fontSize: 18,
            fontWeight: 'bold',
            lineHeight: 24,
          },
        },
        {
          type: 'text',
          left: 'center',
          top: '55%',
          style: {
            text: '成交客户数',
            textAlign: 'center',
            fill: '#8A8C8E',
            fontSize: 12,
          },
        },
      ],
      series: [
        {
          type: 'pie',
          radius: ['50%', '75%'],
          avoidLabelOverlap: true,
          label: {
            show: true,
            position: 'outside',
            formatter: '{d}%\n{b}',
            fontSize: 12,
            color: '#414243',
          },
          labelLine: { show: true, length: 10, length2: 20 },
          data: [
            { value: 74.3, name: '老客户' },
            { value: 25.7, name: '新客户' },
          ],
        },
      ],
    });
    // Adjust graphic for better layout
    donut2.setOption({
      graphic: [
        {
          type: 'group',
          left: 'center',
          top: 'center',
          children: [
            {
              type: 'text',
              z: 100,
              left: 'center',
              top: -10,
              style: {
                fill: '#414243',
                text: '148',
                font: 'bold 18px sans-serif',
              },
            },
            {
              type: 'text',
              z: 100,
              left: 'center',
              top: 15,
              style: {
                fill: '#8A8C8E',
                text: '成交客户数',
                font: '12px sans-serif',
              },
            },
          ],
        },
      ],
    });
    chartInstances.value.push(donut2);
  }
};

onMounted(() => {
  nextTick(initCharts);
  window.addEventListener('resize', () => chartInstances.value.forEach((c) => c.resize()));
});

onUnmounted(() => {
  chartInstances.value.forEach((c) => c.dispose());
});

const overviewData = [
  { label: '客户总数', value: '8976', trend: '+1.01%', up: true },
  { label: '新增客户数(人)', value: '69', trend: '-2.54%', up: false },
  { label: '新增会员数(人)', value: '38', trend: '+0.6%', up: true },
  { label: '到店客户数(人)', value: '38', trend: '+0.48%', up: true },
  { label: '开卡充值客户数(人)', value: '69', trend: '-2.54%', up: false },
];

const analysisData = [
  { label: '成交金额(元)', value: '21207.91', trend: '+1.01%', up: true },
  { label: '成交客户数(人)', value: '148', trend: '-2.54%', up: false },
  { label: '客单价(元)', value: '69', trend: '-2.54%', up: false },
];
</script>

<template>
  <div class="min-h-screen bg-[#F6F8FA] pb-10">
    <van-nav-bar title="数据中心" left-arrow fixed placeholder />

    <main class="p-3 flex flex-col gap-3">
      <!-- Customer Overview -->
      <section class="bg-white rounded-lg p-3">
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-lg font-medium text-[#1A1D1E]">客户总览</h2>
          <div class="flex items-center text-sm text-[#8A8C8E]">全部指标 <van-icon name="arrow" /></div>
        </div>

        <!-- Horizontal Scrolling Area -->
        <div ref="overviewScrollRef" class="overflow-x-auto no-scrollbar mb-2" @scroll="handleOverviewScroll">
          <div class="flex flex-col gap-2 w-max pb-1">
            <div class="flex gap-2">
              <div
                v-for="(item, index) in overviewData.slice(0, 3)"
                :key="'r1-' + index"
                class="w-[148px] p-2 rounded-md border-[0.5px] border-solid"
                :class="index === 0 ? 'bg-[#F8F5FF] border-[#8459FF]' : 'bg-[#FAFAFA] border-transparent'"
              >
                <div class="flex items-center justify-between mb-1">
                  <span class="text-sm text-[#414243]">{{ item.label }}</span>
                  <van-icon name="question-o" class="text-[#BCBEC0] text-xs" />
                </div>
                <div class="text-xl font-medium text-[#1A1D1E] mb-2">{{ item.value }}</div>
                <div class="flex items-center gap-1 text-xs text-[#8A8C8E]">
                  较前7日
                  <span :class="item.up ? 'text-[#12A84F]' : 'text-[#FF344D]'">
                    <van-icon name="down" :class="item.up ? 'rotate-180' : ''" /> {{ item.trend }}
                  </span>
                </div>
              </div>
            </div>
            <div class="flex gap-2">
              <div
                v-for="(item, index) in overviewData.slice(3)"
                :key="'r2-' + index"
                class="w-[148px] p-2 rounded-md border-[0.5px] border-solid bg-[#FAFAFA] border-transparent"
              >
                <div class="flex items-center justify-between mb-1">
                  <span class="text-sm text-[#414243]">{{ item.label }}</span>
                  <van-icon name="question-o" class="text-[#BCBEC0] text-xs" />
                </div>
                <div class="text-xl font-medium text-[#1A1D1E] mb-2">{{ item.value }}</div>
                <div class="flex items-center gap-1 text-xs text-[#8A8C8E]">
                  较前7日
                  <span :class="item.up ? 'text-[#12A84F]' : 'text-[#FF344D]'">
                    <van-icon name="down" :class="item.up ? 'rotate-180' : ''" /> {{ item.trend }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Scroll Indicator -->
        <div class="flex justify-center gap-[4px] mb-4 h-[6px] items-center">
          <div
            class="h-[6px] rounded-full transition-all duration-300"
            :class="scrollProgress < 0.5 ? 'w-[20px] bg-[#8459FF]' : 'w-[6px] bg-[#D7C9FF]'"
          ></div>
          <div
            class="h-[6px] rounded-full transition-all duration-300"
            :class="scrollProgress >= 0.5 ? 'w-[20px] bg-[#8459FF]' : 'w-[6px] bg-[#D7C9FF]'"
          ></div>
        </div>

        <!-- Tabs & Chart -->
        <div class="flex gap-2 mb-4">
          <van-button class="!h-auto !px-4 !py-1.5 !text-xs !rounded !bg-[#F8F8F8] !text-[#1A1D1E] !border-none">客户总数</van-button>
          <van-button class="!h-auto !px-4 !py-1.5 !text-xs !rounded !bg-[#F2EEFF] !text-[#8459FF] !border-[0.5px] !border-solid !border-[#8459FF]">
            持卡/非持卡
          </van-button>
        </div>
        <div ref="barChartRef" class="w-full h-40"></div>
      </section>

      <!-- Customer Analysis -->
      <section class="bg-white rounded-lg p-3">
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-lg font-medium text-[#1A1D1E]">客户成交</h2>
        </div>

        <div class="bg-[#F6F6F6] p-0.5 rounded-md flex mb-3">
          <van-button
            v-for="(name, i) in ['客户消费', '开卡充值']"
            :key="i"
            @click="activeSegment = i"
            class="!flex-1 !h-auto !py-1 !text-sm !rounded transition-all !border-none"
            :class="activeSegment === i ? '!bg-white shadow-sm font-medium !text-[#1A1D1E]' : '!bg-transparent !text-[#414243]'"
          >
            {{ name }}
          </van-button>
        </div>

        <div class="grid grid-cols-2 gap-2 mb-4">
          <div
            v-for="(item, index) in analysisData"
            :key="index"
            class="p-2 rounded-md border-[0.5px] border-solid"
            :class="index === 0 ? 'bg-[#F8F5FF] border-[#8459FF]' : 'bg-[#FAFAFA] border-transparent'"
          >
            <div class="flex items-center justify-between mb-1">
              <span class="text-sm text-[#414243]">{{ item.label }}</span>
              <van-icon name="question-o" class="text-[#BCBEC0] text-xs" />
            </div>
            <div class="text-xl font-medium text-[#1A1D1E] mb-2">{{ item.value }}</div>
            <div class="flex items-center gap-1 text-xs text-[#8A8C8E]">
              较前7日
              <span :class="item.up ? 'text-[#12A84F]' : 'text-[#FF344D]'">
                <van-icon name="down" :class="item.up ? 'rotate-180' : ''" /> {{ item.trend }}
              </span>
            </div>
          </div>
        </div>

        <div class="flex gap-2 mb-4">
          <van-button class="!h-auto !px-4 !py-1.5 !text-sm !rounded !bg-[#F2EEFF] !text-[#8459FF] !border-[0.5px] !border-solid !border-[#8459FF]">
            成交金额
          </van-button>
          <van-button class="!h-auto !px-4 !py-1.5 !text-sm !rounded !bg-[#F6F8FA] !text-[#1A1D1E] !border-none">是否首次</van-button>
        </div>
        <div ref="lineChartRef" class="w-full h-52"></div>
      </section>

      <!-- Distribution Charts -->
      <section class="flex flex-col gap-3">
        <!-- Customer Source Channel -->
        <div class="bg-white rounded-lg p-3">
          <div class="flex items-center gap-1 mb-4">
            <h2 class="text-lg font-medium text-[#1A1D1E]">客户来源渠道占比</h2>
            <van-icon name="question-o" class="text-[#BCBEC0] text-sm" />
          </div>
          <div ref="donutChart1Ref" class="w-full h-52"></div>
        </div>

        <!-- Customer Type Share -->
        <div class="bg-white rounded-lg p-3">
          <div class="flex items-center gap-1 mb-4">
            <h2 class="text-lg font-medium text-[#1A1D1E]">成交客户类型占比</h2>
            <van-icon name="question-o" class="text-[#BCBEC0] text-sm" />
          </div>
          <div ref="donutChart2Ref" class="w-full h-52"></div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
