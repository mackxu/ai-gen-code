<template>
  <div class="min-h-screen bg-gray-50 pb-10">
    <!-- Section: 网店交易 (Refined Grid Layout) -->
    <div class="mt-3 mx-4 bg-white rounded-xl overflow-hidden shadow-sm">
      <!-- Selectors -->
      <div class="flex justify-between items-center px-4 py-4 mb-2">
        <div class="flex items-center gap-1 text-[13px] text-gray-600 font-medium">
          <span>日报 | 2021-09-09</span>
          <van-icon name="arrow-down" size="10" />
        </div>
        <div class="flex items-center gap-1 text-[13px] text-gray-600 font-medium">
          <span>全部门店</span>
          <van-icon name="arrow-down" size="10" />
        </div>
      </div>

      <!-- Title -->
      <div class="px-4 text-base font-medium text-gray-900 mb-2">网店交易</div>
      
      <!-- Grid Metrics -->
      <div class="grid grid-cols-2">
        <div 
          v-for="(metric, index) in transactionMetrics" 
          :key="index" 
          :class="[
            'p-4 border-b border-gray-50 flex flex-col justify-center min-h-[80px]',
            index % 2 === 0 ? 'border-r' : ''
          ]"
        >
          <div class="flex items-center justify-between w-full mb-1">
            <span class="text-gray-500 text-[13px] tracking-tight">{{ metric.label }}</span>
            <van-icon v-if="metric.help" name="question-o" size="14" class="text-[#cccccc]" />
          </div>
          <div class="text-2xl font-medium text-gray-900 tracking-tight leading-none pt-1">
            {{ metric.value }}
          </div>
        </div>
        <!-- Placeholder for odd number of items -->
        <div v-if="transactionMetrics.length % 2 !== 0" class="p-4 border-b border-gray-50 border-r-0"></div>
      </div>
    </div>

    <!-- Section: 网店交易转化 -->
    <div class="mt-3 mx-4 p-4 bg-white rounded-xl overflow-hidden">
      <div class="text-base font-medium text-gray-900 mb-4">网店交易转化</div>
      <div class="h-[300px]">
        <div ref="funnelChartRef" class="w-full h-full"></div>
      </div>
    </div>

    <!-- Section: 交易指标趋势 -->
    <div class="mt-3 mx-4 p-4 bg-white rounded-xl">
      <div class="flex justify-between items-center mb-4">
        <div class="text-base font-medium text-gray-900">交易指标趋势</div>
        <div class="flex items-center text-xs text-gray-400">
          全部指标 <van-icon name="arrow" />
        </div>
      </div>
      
      <!-- Metrics Slider: Two Rows Horizontal -->
      <div class="overflow-x-auto no-scrollbar pb-1">
        <div class="grid grid-flow-col grid-rows-2 gap-3 w-max">
          <div 
            v-for="(ind, index) in indicators" 
            :key="index"
            class="w-[160px] p-3 rounded-lg border transition-all"
            :class="ind.active ? 'border-violet-200 bg-violet-50/30' : 'border-gray-50 bg-gray-50/30'"
          >
            <div class="flex items-center justify-between text-[11px] text-gray-500 mb-1">
              {{ ind.label }}
              <van-icon name="question-o" size="12" class="text-[#cccccc]" />
            </div>
            <div class="text-xl font-medium text-gray-900 mb-0.5">{{ ind.value }}</div>
            <div class="flex items-center gap-1 text-[10px]">
              <span class="text-gray-400">较前1日</span>
              <span :class="ind.up ? 'text-green-500' : 'text-red-500'" class="flex items-center gap-0.5 font-medium">
                <van-icon name="down" :class="{ 'rotate-180': ind.up }" />
                {{ ind.change }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator Dots -->
      <div class="flex justify-center items-center gap-1.5 mt-2">
        <div class="w-1.5 h-1.5 rounded-full bg-violet-500"></div>
        <div class="w-1.5 h-1.5 rounded-full bg-gray-200"></div>
      </div>

      <!-- Chart -->
      <div class="mt-4">
        <div class="flex items-center gap-2 mb-2">
          <div class="w-3 h-1 bg-violet-500 rounded-full"></div>
          <span class="text-xs text-gray-500">累计交易金额</span>
        </div>
        <div ref="trendChartRef" class="w-full h-[200px]"></div>
      </div>
    </div>

    <!-- Section: 退款看板 -->
    <div class="mt-3 mx-4 p-4 bg-white rounded-xl">
      <div class="text-base font-medium text-gray-900 mb-4">退款看板</div>
      
      <div class="grid grid-cols-2 gap-3 mb-6">
        <div 
          v-for="(metric, index) in refundMetrics" 
          :key="index"
          :class="['p-3 rounded-lg border', metric.active ? 'border-violet-200 bg-violet-50/30' : 'border-gray-50 bg-gray-50/30']"
        >
          <div class="flex items-center justify-between text-[11px] text-gray-500 mb-1">
            {{ metric.label }}
            <van-icon name="question-o" size="12" class="text-[#cccccc]" />
          </div>
          <div class="text-xl font-medium text-gray-900 mb-0.5">{{ metric.value }}</div>
          <div class="flex items-center gap-1 text-[10px]">
            <span class="text-gray-400">较前1日</span>
            <span :class="metric.up ? 'text-green-500' : 'text-red-500'" class="flex items-center gap-0.5 font-medium">
              <van-icon name="down" :class="{ 'rotate-180': metric.up }" />
              {{ metric.change }}
            </span>
          </div>
        </div>
      </div>

      <!-- Chart -->
      <div>
        <div class="flex items-center gap-2 mb-2">
          <div class="w-3 h-1 bg-violet-500 rounded-full"></div>
          <span class="text-xs text-gray-500">成功退款金额</span>
        </div>
        <div ref="refundChartRef" class="w-full h-[200px]"></div>
      </div>
    </div>

    <!-- Section: 单笔交易金额分布 -->
    <div class="mt-3 mx-4 p-4 bg-white rounded-xl">
      <div class="flex items-center gap-1 mb-6">
        <span class="text-base font-medium text-gray-900">单笔交易金额分布</span>
        <van-icon name="question-o" size="16" class="text-[#cccccc]" />
      </div>
      
      <div class="flex items-center justify-center">
        <div ref="singleDistChartRef" class="w-full h-64"></div>
      </div>
    </div>

    <!-- Section: 用户交易金额分布 -->
    <div class="mt-3 mx-4 p-4 bg-white rounded-xl">
      <div class="text-base font-medium text-gray-900 mb-6">用户交易金额分布</div>
      
      <div class="flex items-center justify-center">
        <div ref="userDistChartRef" class="w-full h-64"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, shallowRef } from 'vue';
import type { ShallowRef } from 'vue';
import * as echarts from 'echarts';

interface ChartDataItem {
  value: number;
  name: string;
}

interface MetricItem {
  label: string;
  value: string;
  change?: string;
  up?: boolean;
  active?: boolean;
  help?: boolean;
}

// --- State ---
const activeIndicator = ref(0);

// --- Chart Refs ---
const funnelChartRef = ref<HTMLElement | null>(null);
const trendChartRef = ref<HTMLElement | null>(null);
const refundChartRef = ref<HTMLElement | null>(null);
const singleDistChartRef = ref<HTMLElement | null>(null);
const userDistChartRef = ref<HTMLElement | null>(null);

const funnelChart = shallowRef<echarts.ECharts | null>(null);
const trendChart = shallowRef<echarts.ECharts | null>(null);
const refundChart = shallowRef<echarts.ECharts | null>(null);
const singleDistChart = shallowRef<echarts.ECharts | null>(null);
const userDistChart = shallowRef<echarts.ECharts | null>(null);

// --- Mock Data ---
const transactionMetrics: MetricItem[] = [
  { label: '访客数', value: '148', help: true },
  { label: '下单金额(元)', value: '148', help: true },
  { label: '支付金额(元)', value: '88', help: true },
  { label: '支付客户数(人)', value: '59.46%', help: true },
  { label: '下单人数(人)', value: '1443', help: true },
  { label: '客单价(元)', value: '76', help: true },
  { label: '成功退款金额(元)', value: '88', help: true },
  { label: '成功退款笔数', value: '59.46%', help: true },
  { label: '退款率', value: '13.4%', help: true },
];

const indicators: MetricItem[] = [
  { label: '累计交易金额(元)', value: '20002.89', change: '+1.01%', up: true, active: true },
  { label: '累计交易笔数', value: '69', change: '-2.54%', up: false },
  { label: '首次交易人数(人)', value: '38', change: '+0.48%', up: true },
  { label: '客单价(元)', value: '8976', change: '-0.40%', up: false },
  { label: '笔单价(元)', value: '698', change: '-0.40%', up: false },
  { label: '支付转化率', value: '15.4%', change: '+0.20%', up: true },
  { label: '复购人数', value: '12', change: '+5.00%', up: true },
  { label: '退款笔数', value: '2', change: '-1.00%', up: false },
];

const refundMetrics: MetricItem[] = [
  { label: '成功退款金额(元)', value: '8976', change: '+1.01%', up: true, active: true },
  { label: '成功退款笔数', value: '69', change: '-2.54%', up: false },
  { label: '退款率', value: '38', change: '-2.54%', up: false },
];

const singleDistData: ChartDataItem[] = [
  { value: 16.2, name: '100元以下' },
  { value: 41.9, name: '100-200元' },
  { value: 23.1, name: '200-300元' },
  { value: 11.2, name: '300-400元' },
  { value: 9.6, name: '400元以上' },
];

const userDistData: ChartDataItem[] = [
  { value: 13.2, name: '1000元以下' },
  { value: 34.9, name: '1000-2000元' },
  { value: 23.7, name: '2000-3000元' },
  { value: 12.9, name: '3000-4000元' },
  { value: 15.3, name: '4000元以上' },
];

// --- Chart Initialization ---
const initFunnelChart = () => {
  if (!funnelChartRef.value) return;
  funnelChart.value = echarts.init(funnelChartRef.value);
  funnelChart.value.setOption({
    color: ['#8b5cf6', '#ec4899', '#f97316'],
    series: [
      {
        name: 'Funnel',
        type: 'funnel',
        left: '10%',
        right: '35%',
        top: 20,
        bottom: 20,
        width: '45%',
        min: 0,
        max: 100,
        minSize: '30%',
        maxSize: '100%',
        sort: 'descending',
        gap: 2,
        label: {
          show: true,
          position: 'inside',
          color: '#fff',
          fontSize: 14,
          fontWeight: 500,
          formatter: '{b}'
        },
        data: [
          { value: 100, name: '访客' },
          { value: 66, name: '下单' },
          { value: 33, name: '支付' },
        ],
      },
      {
        name: 'Funnel Labels',
        type: 'funnel',
        left: '10%',
        right: '35%',
        top: 20,
        bottom: 20,
        width: '45%',
        min: 0,
        max: 100,
        minSize: '30%',
        maxSize: '100%',
        sort: 'descending',
        gap: 2,
        label: {
          show: true,
          position: 'right',
          formatter: (params: any) => {
            if (params.name === '下单') return '{gray|访问-下单转化率}\n{val|57.28%}';
            if (params.name === '支付') return '{gray|访问-支付转化率}\n{val|27.31%}';
            return '';
          },
          rich: {
            gray: {
              color: '#9ca3af',
              fontSize: 11,
              lineHeight: 18,
              padding: [0, 0, 0, 10]
            },
            val: {
              color: '#374151',
              fontSize: 16,
              fontWeight: 500,
              lineHeight: 22,
              padding: [0, 0, 0, 10]
            }
          }
        },
        labelLine: {
          show: true,
          length: 30,
          lineStyle: {
            color: '#e5e7eb',
            type: 'solid'
          }
        },
        data: [
          { value: 100, name: '访客' },
          { value: 66, name: '下单' },
          { value: 33, name: '支付' },
        ],
      }
    ],
  });
};

const initTrendChart = () => {
  if (!trendChartRef.value) return;
  trendChart.value = echarts.init(trendChartRef.value);
  trendChart.value.setOption({
    grid: { left: '10%', right: '5%', top: '15%', bottom: '15%' },
    xAxis: {
      type: 'category',
      data: ['9-03', '9-04', '9-05', '9-06', '9-07', '9-08', '9-09'],
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#9ca3af', fontSize: 10 },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { type: 'dashed', color: '#f3f4f6' } },
      axisLabel: { color: '#9ca3af', fontSize: 10 },
    },
    series: [
      {
        data: [1200, 1500, 1800, 1900, 2400, 2200, 2800],
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#8b5cf6', width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(139, 92, 246, 0.2)' },
            { offset: 1, color: 'rgba(139, 92, 246, 0)' },
          ]),
        },
      },
    ],
  });
};

const initRefundChart = () => {
  if (!refundChartRef.value) return;
  refundChart.value = echarts.init(refundChartRef.value);
  refundChart.value.setOption({
    grid: { left: '10%', right: '5%', top: '15%', bottom: '15%' },
    xAxis: {
      type: 'category',
      data: ['01-01', '01-02', '01-03', '01-04', '01-05', '01-06', '01-07'],
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#9ca3af', fontSize: 10 },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { type: 'dashed', color: '#f3f4f6' } },
      axisLabel: { color: '#9ca3af', fontSize: 10 },
    },
    series: [
      {
        data: [300, 400, 800, 700, 1100, 900, 1300],
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#8b5cf6', width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(139, 92, 246, 0.2)' },
            { offset: 1, color: 'rgba(139, 92, 246, 0)' },
          ]),
        },
      },
    ],
  });
};

const initDonutChart = (el: HTMLElement | null, chartRef: ShallowRef<echarts.ECharts | null>, data: ChartDataItem[]) => {
  if (!el) return;
  chartRef.value = echarts.init(el);
  chartRef.value.setOption({
    color: ['#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#fbbf24'],
    series: [
      {
        type: 'pie',
        radius: ['40%', '60%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: true,
        label: {
          show: true,
          position: 'outside',
          formatter: '{percent|{c}%}\n{name|{b}}',
          rich: {
            percent: {
              fontSize: 12,
              fontWeight: 500,
              color: '#111827',
              lineHeight: 18,
              align: 'center'
            },
            name: {
              fontSize: 10,
              color: '#6b7280',
              align: 'center'
            },
          },
        },
        labelLine: {
          show: true,
          length: 10,
          length2: 15,
          smooth: true,
        },
        data: data,
      },
    ],
  });
};

onMounted(() => {
  initFunnelChart();
  initTrendChart();
  initRefundChart();
  initDonutChart(singleDistChartRef.value, singleDistChart, singleDistData);
  initDonutChart(userDistChartRef.value, userDistChart, userDistData);

  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  funnelChart.value?.dispose();
  trendChart.value?.dispose();
  refundChart.value?.dispose();
  singleDistChart.value?.dispose();
  userDistChart.value?.dispose();
});

const handleResize = () => {
  funnelChart.value?.resize();
  trendChart.value?.resize();
  refundChart.value?.resize();
  singleDistChart.value?.resize();
  userDistChart.value?.resize();
};
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
