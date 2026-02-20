<script setup lang="ts">
import { ref } from "vue";
import type { Game } from "../types/Home";
import Games from "@/data/Home.json";

const games = ref<Game[]>(Games);
</script>

<template>
  <div class="flex justify-evenly">
    <div
      v-for="(game, index) in games"
      :key="index"
      class="bg-gray-800 p-5 w-[32%] mt-5 rounded-lg"
    >
      <img :src="game.img" :alt="game.alt" />
    </div>
  </div>

</template>

<style scoped></style>
