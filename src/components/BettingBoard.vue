<!-- <script setup lang="ts">
import { ref } from "vue";
import BetInvoice from "./BetInvoice.vue";
import type { BettingBoard } from '../types/BettingBoard';
import { headerData, leftColumnData, mainGridData, footerData } from '@/data/BettingBoard.json';

const hoveredItem = ref("");

const headers = ref<BettingBoard[]>(headerData);

const leftColumn = ref<BettingBoard[]>(leftColumnData);

const mainGrid = ref<BettingBoard[]>(mainGridData);

const footers = ref<BettingBoard[]>(footerData);

const setHover = (label:string) => {
  hoveredItem.value = label;
};

const isHovered = (label:string) => {
  switch (hoveredItem.value) {
    case "RED":
      return ["1", "2", "3", "4", "5", "6"].includes(label);
    case "BLACK":
      return ["7", "8", "9", "10", "11", "12"].includes(label);
    case "EVENT":
      return ["2", "4", "6", "8", "10", "12"].includes(label);
    case "ODD":
      return ["1", "3", "5", "7", "9", "11"].includes(label);
    case "A":
      return ["3", "6", "9", "12"].includes(label);
    case "B":
      return ["2", "5", "8", "11"].includes(label);
    case "C":
      return ["1", "4", "7", "10"].includes(label);
    default:
      return hoveredItem.value === label;
  }
};
</script> -->
<script setup>
import { ref } from 'vue';

const hoveredItem = ref('');

const headers = [
  { label: 'RED', class: 'col-span-3 bg-red-500 text-white flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: 'BLACK', class: 'col-span-3 bg-black text-white flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' }
];

const leftColumn = [
  { label: '0', class: 'row-span-3 bg-[rgb(0,119,75)] text-white flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' }
];

const mainGrid = [
  { label: '3', class: 'bg-white text-red-500 flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '6', class: 'bg-white text-red-500 flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '9', class: 'bg-white text-black flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '12', class: 'bg-white text-black flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: 'A', class: 'bg-[rgb(0,119,75)]  text-white flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '2', class: 'bg-white text-red-500 flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '5', class: 'bg-white text-red-500 flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '8', class: 'bg-white text-black flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '11', class: 'bg-white text-black flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: 'B', class: 'bg-[rgb(0,119,75)]  text-white flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '1', class: 'bg-white text-red-500 flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '4', class: 'bg-white text-red-500 flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '7', class: 'bg-white text-black flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: '10', class: 'bg-white text-black flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: 'C', class: 'bg-[rgb(0,119,75)]  text-white flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' }
];

const footers = [
  { label: 'EVENT', class: 'col-span-3 bg-yellow-400 flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' },
  { label: 'ODD', class: 'col-span-3 bg-orange-400 flex items-center justify-center hover:shadow-[inset_0_0_30px_15px_#ff5]', ratio: '1:2' }
];

const setHover = (label) => {
  hoveredItem.value = label;
};

const isHovered = (label) => {
  switch (hoveredItem.value) {
    case 'RED':
      return ['1', '2', '3', '4', '5', '6'].includes(label);
    case 'BLACK':
      return ['7', '8', '9', '10', '11', '12'].includes(label);
    case 'EVENT':
      return ['2', '4', '6', '8', '10', '12'].includes(label);
    case 'ODD':
      return ['1', '3', '5', '7', '9', '11'].includes(label);
    case 'A':
      return ['3', '6', '9', '12'].includes(label);
    case 'B':
      return ['2', '5', '8', '11'].includes(label);
    case 'C':
      return ['1', '4', '7', '10'].includes(label);
    default:
      return hoveredItem.value === label;
  }
};
</script>
<template>
  <div class="grid grid-cols-6 grid-rows-5 gap-[2px] h-full text-center">
    <!-- Header row -->
    <div
      v-for="header in headers"
      :key="header.label"
      :class="[header.class, { hovered: isHovered(header.label) }]"
      @mouseover="setHover(header.label)"
      @mouseleave="setHover('')"
    >
      <div class="text-center">
        <span class="text-[20px] font-bold 2xl:text-[27px]">{{ header.label }}</span>
        <p>{{ header.ratio }}</p>
      </div>
    </div>

    <!-- Left column -->
    <div
      v-for="left in leftColumn"
      :key="left.label"
      :class="[left.class, { hovered: isHovered(left.label) }]"
      @mouseover="setHover(left.label)"
      @mouseleave="setHover('')"
    >
      <div class="text-center">
        <span class="text-4xl font-bold text-[96px]">{{ left.label }}</span>
        <p>{{ left.ratio }}</p>
      </div>
    </div>

    <!-- Main grid -->
    <div
      v-for="cell in mainGrid"
      :key="cell.label"
      :class="[cell.class, { hovered: isHovered(cell.label) }]"
      @mouseover="setHover(cell.label)"
      @mouseleave="setHover('')"
    >
      <div class="text-center ">
        <span class="text-4xl font-bold 2xl:text-[45px]">{{ cell.label }}</span>
        <p>{{ cell.ratio }}</p>
      </div>
    </div>

    <!-- Footer row -->
    <div
      v-for="footer in footers"
      :key="footer.label"
      :class="[footer.class, { hovered: isHovered(footer.label) }]"
      @mouseover="setHover(footer.label)"
      @mouseleave="setHover('')"
    >
      <div class="text-center">
        <span class="text-[20px] font-bold 2xl:text-[27px]">{{ footer.label }}</span>
        <p>{{ footer.ratio }}</p>
      </div>
    </div>
  </div>
</template>
                                      