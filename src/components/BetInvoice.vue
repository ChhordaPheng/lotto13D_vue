<script setup lang="ts">
import { ref } from "vue";
import { lastGamesData, InvoiceData } from "@/data/BetInvoice";
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();
const lastGames = ref(lastGamesData);

const invoices = ref(InvoiceData);

const showPrint = ref(false);
function closePrint() {
  showPrint.value = false;
}
const printPage = () => {
  window.print();
};

// check print to show data in invoice

</script>

<template>
  <div>
    <div class="betInvoice">
      <div class="text-white p-3 bg-green-800 font-bold">
        <p>{{ $t("betInvoice.invoice") }}</p>
      </div>
      <div class="p-3 font-bold">
        <p class="uppercase">rnd20240812spn#207</p>
        <p>{{ $t("betInvoice.outStanding") }} : 0.00</p>
      </div>
    </div>
    <!-- recent order -->
    <div class="recentOrder">
      <div class="p-3 bg-green-100 font-bold uppercase">
        <p>{{ $t("betInvoice.recentOrder") }}</p>
      </div>
      <div class="relative max-h-[45dvh] overflow-auto">
        <div class="" v-for="invoice in invoices" :key="invoice.id">
          <div class="flex justify-between p-3 bg-[rgb(249,249,249)]">
            <p class="uppercase font-bold text-blue-900">
              {{ invoice.invoice_name }}
            </p>
            <button @click="showPrint = true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                aria-hidden="true"
                role="img"
                width="25px"
                height="25px"
                viewBox="0 0 48 48"
                class="text-gray-500"
              >
                <path
                  fill="currentColor"
                  d="M31.75 8a3.25 3.25 0 0 1 3.245 3.066l.005.184V14h1.75c2.9 0 5.25 2.35 5.25 5.25v13.5A3.25 3.25 0 0 1 38.75 36H35v1.75A3.25 3.25 0 0 1 31.75 41h-15.5A3.25 3.25 0 0 1 13 37.75V36H9.25A3.25 3.25 0 0 1 6 32.75v-13.5C6 16.35 8.35 14 11.25 14H13v-2.75a3.25 3.25 0 0 1 3.066-3.245L16.25 8zM15.5 37.75c0 .414.336.75.75.75h15.5a.75.75 0 0 0 .75-.75v-8.5a.75.75 0 0 0-.75-.75h-15.5a.75.75 0 0 0-.75.75zM31.75 10.5h-15.5a.75.75 0 0 0-.743.648l-.007.102V14h17v-2.75a.75.75 0 0 0-.648-.743z"
                ></path>
              </svg>
            </button>
          </div>
          <!-- Dialog for print -->
          <div
            @click.self="closePrint"
            v-if="showPrint"
            class="fixed inset-0 z-30 bg-black bg-opacity-50 flex items-center justify-center"
          >
            <!-- Print Content -->
            <div
              class="bg-[#f3f3f3] p-[20px] rounded-lg shadow-lg max-w-[350px]"
            >
              <div class="p-[10px] bg-gray-300 w-full h-full rounded-lg">
                <div class="bg-white w-full h-full p-[10px]">
                  <div class="flex justify-between items-center">
                    <div class="logo w-[30%]">
                      <img src="/OthersLogo/mt-logo-dark.png" alt="logo" />
                    </div>
                    <div class="text-center">
                      <h1 class="uppercase font-bold text-2xl text-[21px]">
                        mt 13d
                      </h1>
                      <p class="font-medium text-[10px] cursor-pointer">
                        http://mt-roulette13d.com
                      </p>
                    </div>
                  </div>
                  <div class="text-center mt-5">
                    <div class="flex justify-center">
                      <img src="/public/OthersLogo/ball.svg" alt="ball" />
                      <img src="/public/OthersLogo/ball.svg" alt="ball" />
                      <img src="/public/OthersLogo/ball.svg" alt="ball" />
                      <h1 class="uppercase mx-2 font-bold text-2xl text-[21px]">
                        receipt
                      </h1>
                      <img src="/public/OthersLogo/ball.svg" alt="ball" />
                      <img src="/public/OthersLogo/ball.svg" alt="ball" />
                      <img src="/public/OthersLogo/ball.svg" alt="ball" />
                    </div>
                    <p class="font-light text-[13px] uppercase">
                      rnd20240818spn1#236
                    </p>
                  </div>
                  <div
                    class="flex justify-between text-[12px] border-b-2 mt-2 border-gray-400"
                  >
                    <p class="uppercase font-medium">#dlt12482ll</p>
                    <p>2024-08-18</p>
                  </div>
                  <div
                    class="flex justify-between mx-2 font-medium text-[14px] border-b-2 border-dotted mt-2 border-gray-400"
                  >
                    <p class="">Number</p>
                    <p>Bet</p>
                    <p>Win/Lost</p>
                  </div>
                  <div
                    v-for="invoice in InvoiceData"
                    :key="invoice.id"
                  >
                    <span
                    class="flex justify-between pb-5 mx-2 text-[14px] border-b-2 border-dashed mt-2 border-gray-400"
                    v-for="number in invoice.numbers" :key="number.id"
                    >
                      <p class="font-medium">{{ number.number }}</p>
                      <p>{{ number.amount }}</p>
                      <p>{{ number.win_amount }}</p>
                    </span>
                  </div>
                  <div
                    class="flex uppercase justify-between mx-2 font-medium text-[14px] py-3"
                  >
                    <p class="">total amount</p>
                    <p>khr 0</p>
                  </div>
                  <div
                    class="flex justify-between text-[12px] my-2 items-center"
                  >
                    <div class="">
                      <h1 class="font-bold">Approved by:</h1>
                      <p class="font-medium uppercase cursor-pointer">
                        ittestaa002
                      </p>
                    </div>
                    <div class="logo w-[25%]">
                      <img src="/OthersLogo/QRcode.svg" alt="logo" />
                    </div>
                  </div>
                </div>
              </div>
              <div class="flex justify-center mt-3">
                <button
                  class="py-2 px-4 bg-[#6B6B6B] rounded-md text-white mr-3"
                  @click="closePrint"
                >
                  Cancel
                </button>
                <button
                  class="py-2 px-4 bg-green-800 rounded-md text-white"
                  @click="printPage"
                >
                  Print
                </button>
              </div>
            </div>
          </div>

          <div class="">
            <div
              class="px-3 py-1 flex justify-between items-center hover:bg-slate-100"
              v-for="num in invoice.numbers"
              :key="num.id"
            >
              <div
                v-for="(invoice, index) in InvoiceData"
                class="flex justify-center items-center"
              >
                <span v-for="number in invoice.numbers" :key="number.id">
                  <input
                    class="size-4"
                    type="checkbox"
                    v-bind="number.checked"
                  />
                </span>
                <label class="font-bold ml-1 text-sm uppercase w-[50px]">
                  {{ num.number }}
                </label>
              </div>
              <div class="text-xs flex items-center w-[33%]">
                {{ num.amount }}
              </div>
              <div class="text-red-500 text-sm font-medium">
                {{ num.win_amount }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="p-3 bg-green-100 font-bold uppercase">
        <p>{{ $t("betInvoice.lastGame") }}</p>
      </div>
      <div
        class="py-1 flex justify-between items-center"
        v-for="lastGame in lastGames"
        :key="lastGame.id"
      >
        <div class="flex justify-center items-center">
          <label class="font-bold ml-1 text-sm uppercase">
            {{ lastGame.invoice_name }}
          </label>
        </div>
        <div class="text-sm font-medium">
          {{ lastGame.color !== "" ? lastGame.color : "--" }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
