<script setup lang="ts">
import BettingBoard from "@/components/BettingBoard.vue";
import BetInvoice from "@/components/BetInvoice.vue";
import { ref, onMounted, onUnmounted, computed } from "vue";
import type { Balls } from '../types/Roulette';
import ballData from '@/data/Roulete.json';

const count = ref(54);
let timer: number;

const decrementCount = () => {
  if (count.value > 0) {
    count.value -= 1;
  } else {
    count.value = 54;
  }
};
const startCounting = () => {
  timer = setInterval(decrementCount, 1000);
};
const stopCounting = () => {
  if (timer) {
    clearInterval(timer);
  }
};
const activeCoin = ref("coinPink");
const SetActiveCoin = (item: any) => {
  activeCoin.value = item;
};

onMounted(startCounting);
onUnmounted(stopCounting);

// score board

const balls = ref<Balls[]>(ballData);
</script>

<template>
  <!-- <div v-for="invoice in invoices" :key="invoice.id">
        <div class="text-blue-500">
            {{ invoice.invoice_name }}
        </div>
        <div v-for="num in invoice.numbers" :key="num.id">
            <span :style="{color: num.color}">{{ num.number }}</span>
        </div>
    </div> -->

  <div class="w-full h-full flex">
    <!-- sidebar  -->
    <div class="h-full w-full">
      <!-- navbar  -->
      <!-- body  -->
      <div class="flex">
        <!-- bet invoice  -->

        <div class="w-[25%] 2xl:w-[24.5%] p-1">
          <BetInvoice />
        </div>

        <!-- full bet  -->

        <div class="w-full flex flex-col h-full">
          <!-- bet  -->
          <div class="bg-red-200 w-full h-[60%] flex ">
            <!-- spin img  -->
            <div
              class="w-[50%] 2xl:h-[680px] bg-[rgb(41,41,41)] flex justify-center items-center relative"
            >
              <div
                class="absolute top-2 left-3 w-20 h-20 inset-0 flex items-center justify-center border-green-500 border-8 rounded-full"
              >
                <p class="text-red-500 font-bold text-4xl">{{ count }}</p>
              </div>
              <img
                class="max-w-sm max-h-full object-contain 2xl:scale-[1.6]"
                src="../assets/spin.png"
                alt="spin"
              />
            </div>
            <!-- betting board  -->

            <div class="w-[50%] bg-black">
              <BettingBoard />
            </div>
          </div>

          <!-- button  -->
          <div class="w-full h-[14%] p-2">
            <div class="flex w-full items-center justify-center h-full">
              <div class="flex items-center justify-between w-[50%]">
                <button
                class="2xl:lg:h-[8vh] 2xl:px-20 text-[1.8vw] bg-blue-800 text-white text-3xl py-3 px-10 rounded-lg"
                >
                {{ $t('button.repeat') }}
                </button>
                <button
                  class="2xl:lg:h-[8vh] 2xl:px-20 text-[1.8vw] bg-gray-500 text-white text-3xl py-3 px-10 rounded-lg"
                >
                {{ $t('button.cancel') }}
                </button>
                <button
                  class="2xl:lg:h-[8vh] 2xl:px-20 text-[1.8vw] bg-green-700 text-white text-3xl py-3 px-12 rounded-lg"
                >
                {{ $t('button.submit') }}
                </button>
              </div>
              <button class="w-[50%] h-[80%] justify-evenly flex items-center">
                <button
                  @click="SetActiveCoin('cointPink')"
                  :class="[
                    '2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointPink' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl"
                    >១ពាន់</span
                  >
                  <img src="/public/Coin/CoinPink.svg" alt="CoinPink" />
                </button>
                <button
                  @click="SetActiveCoin('cointGreen')"
                  :class="[
                    '2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointGreen' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl">៥ពាន់</span>
                  <img src="/public/Coin/CoinGreen.svg" alt="CoinGreen" />
                </button>
                <button
                  @click="SetActiveCoin('cointPurple')"
                  :class="[
                    '2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointPurple' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl">១ម៉ឺន</span>
                  <img src="/public/Coin/CoinPurple.svg" alt="CoinPurple" />
                </button>
                <button
                  @click="SetActiveCoin('cointYellow')"
                  :class="[
                    '2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointYellow' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl">៥ម៉ឺន</span>
                  <img src="/public/Coin/CoinYellow.svg" alt="CoinYellow" />
                </button>
                <button
                  @click="SetActiveCoin('cointRed')"
                  :class="[
                    '2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointRed' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl">២០ម៉ឺន</span>
                  <img src="/public/Coin/CoinRed.svg" alt="CoinRed" />
                </button>
                <button
                  @click="SetActiveCoin('cointBlue')"
                  :class="[
                    '2xl:w-32 w-16 h-full flex justify-center items-center relative',
                    activeCoin === 'cointBlue' ? 'coinSadow' : '',
                  ]"
                >
                  <span class="absolute font-extrabold 2xl:text-2xl">៥០ម៉ឺន</span>
                  <img src="/public/Coin/CoinBlue.svg" alt="CoinBlue" />
                </button>
              </button>
            </div>
          </div>
          <!-- score  -->
          <div class="w-full flex h-full 2xl:h-full">
            <!-- table score  -->
            <div class="w-[75%]">
              <div
                class="grid grid-cols-21 border-2 border-gray-500 border-r-0 relative"
              >
                <span
                  class="h-full w-full text-[6vw] left-[12%] font-bold font-6vh text-[#1f1f1f17] uppercase pt-3 absolute"
                  >roulette 13d</span
                >
                <div
                  v-for="(ball, index) in balls"
                  :key="index"
                  class="border border-gray-300 p-[3px] flex justify-center  2xl:p-0"
                >
                  <span
                    class="flex items-center 2xl:w-14 2xl:h-14 w-8 h-8 rounded-full text-white font-bold justify-center 2xl:text-[35px]"
                    :style="{ backgroundColor: ball.color }"
                  >
                    {{ ball.num !== null ? ball.num : "" }}
                  </span>
                </div>
              </div>
            </div>
            <!-- color  -->
            <div class="w-[25%] border-2 border-gray-500">
              <div class="flex items-center justify-between px-3 py-1 border">
                <div class="text-red-500 font-bold text-2xl capitalize 2xl:text-4xl">
                  {{ $t("color.red") }}
                </div>
                <div class="text-red-500 font-bold text-2xl 2xl:text-4xl">15</div>
              </div>
              <div class="flex items-center justify-between px-3 py-1 border">
                <div class="text-black font-bold text-2xl capitalize 2xl:text-4xl">
                  {{ $t("color.black") }}
                </div>
                <div class="text-black font-bold text-2xl 2xl:text-4xl">26</div>
              </div>
              <div class="flex items-center justify-between px-3 py-1 border">
                <div class="text-green-500 font-bold text-2xl capitalize 2xl:text-4xl">
                  {{ $t("color.zero") }}
                </div>
                <div class="text-green-500 font-bold text-2xl 2xl:text-4xl">3</div>
              </div>
              <div class="flex items-center justify-between px-3 py-1 border">
                <div class="text-black font-bold text-2xl capitalize 2xl:text-4xl">
                  {{ $t("line.lineA") }}
                </div>
                <div class="text-black font-bold text-2xl 2xl:text-4xl">9</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid-cols-21 {
  grid-template-columns: repeat(21, 1fr);
}

.coinSadow {
  filter: drop-shadow(0.1em 0.75em 0.3em #fd5d9c);
  animation: glow-animation 0.5s ease-in-out infinite alternate;
}

.coinSadow.active {
  filter: drop-shadow(0.1em 0.75em 0.3em #fd5d9c);
  animation: glow-animation 0.5s ease-in-out infinite alternate;
}

@keyframes glow-animation {
  from {
    filter: drop-shadow(0.1em 0.75em 0.3em #fd5d9c);
  }

  to {
    filter: drop-shadow(0.1em 0.75em 0.3em #ffdd20);
  }
}
</style>
