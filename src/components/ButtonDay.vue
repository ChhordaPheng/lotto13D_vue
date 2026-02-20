<script setup lang="ts">
import { defineProps } from "vue";

defineProps({
  label: {
    type: String,
    required: true,
  },
  bgColor: {
    type: String,
    default: "bg-[#00809d]",
  },
  textColor: {
    type: String,
    default: "text-white",
  },
});
</script>
<template>
  <button
    :class="[
      'btn text-white font-bold mr-[5px] w-[9rem] px-[1rem] py-2 rounded hover:text-black',
      bgColor,
      textColor,
    ]"
  >
     {{ $t(`button.${label}`) }}
  </button>
</template>

<style scoped></style>
