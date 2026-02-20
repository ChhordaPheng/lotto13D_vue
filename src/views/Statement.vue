<script setup lang="ts">
import { ref } from "vue";
import Transaction from "../components/ButtonTransaction.vue";
import Calendar from "../components/ButtonCalendar.vue";
import Currency from "../components/ButtonCurrency.vue";
import ButtonDay from "../components/ButtonDay.vue";
import { useI18n } from "vue-i18n";

const t = useI18n;
const showResult = ref(false);
function closeResult() {
  showResult.value = false;
}
const print = () => {
  window.print();
};
</script>

<template>
  <div class="flex justify-between pl-2 mt-2">
    <div class="flex gap-[14px]">
      <Transaction />
      <Calendar />
      <Currency />
    </div>
    <div class="">
      <ButtonDay label="today" bgColor="bg-[#00809d]" />
      <ButtonDay label="yesterday" bgColor="bg-orange-400" />
      <ButtonDay label="week" bgColor="bg-red-500" />
    </div>
  </div>
  <!-- table  -->
  <table class="w-full mt-2">
    <thead>
      <tr>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.no") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.roundingNo") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.loginID") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.account") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.game") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.currency") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.bet") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.validBet") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.commission") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.result") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("statementMenu.winLost") }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr class="bg-gray-100">
        <td class="font-bold text-center border p-1">1</td>
        <td class="font-bold text-center border p-1 uppercase">
          rnd20240818spn1#236
        </td>
        <td class="font-bold text-center border p-1 uppercase">ittestaa002</td>
        <td class="font-bold text-center border p-1 uppercase">player002</td>
        <td class="font-bold text-center border p-1">Lotto</td>
        <td class="font-bold text-center border p-1 uppercase">khr</td>
        <td class="font-bold text-center border p-1">1,000.00</td>
        <td class="font-bold text-center border p-1">1,000.00</td>
        <td class="font-bold text-center border p-1">0.00</td>
        <td
          class="font-bold text-center border p-1 justify-center items-center flex"
        >
          <button
            @click="showResult = true"
            class="bg-black text-white rounded-full w-[32px] h-[32px] justify-center items-center flex"
          >
            11
          </button>
        </td>
        <!-- modal in result  -->
        <div
          class="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center"
          v-if="showResult"
        >
          <div class="w-6/12">
            <div
              class="bg-[#028e6c] uppercase p-5 rounded-t-md text-white text-center font-bold flex justify-between items-center"
            >
              <p class="w-[95%]">round no: rnd20240819spn1#235</p>
              <button
                @click="closeResult"
                class="rounded-full bg-[#047458] w-[20px] h-[20px] flex items-center justify-center"
              >
                <span class="mt-[-3px]">x</span>
              </button>
            </div>
            <div class="bg-white p-[20px]">
              <div class="bg-[#dbdbdb] p-[10px]">
                <div class="bg-[#ededed] flex items-center justify-center">
                  <img
                    class="max-w-[300px]"
                    src="../assets/spin.png"
                    alt="spin"
                  />
                </div>
                <div class="flex justify-center items-center my-1">
                  <span
                    class="flex justify-center items-center text-white bg-black rounded-full w-[65px] h-[65px] text-[45px] font-bold"
                  >
                    <span>11</span>
                  </span>
                </div>
                <table class="w-full bg-white text-center font-bold">
                  <thead>
                    <th
                      @click="print"
                      class="cursor-pointer bg-[#028e6c] text-white border"
                    >
                      <img
                        class=""
                        src="/public/OthersLogo/print.svg"
                        alt="print"
                      />
                    </th>
                    <th class="bg-[#028e6c] text-white p-2 border">No</th>
                    <th class="bg-[#028e6c] text-white p-2 border">Order No</th>
                    <th class="bg-[#028e6c] text-white p-2 border">Bet Type</th>
                    <th class="bg-[#028e6c] text-white p-2 border">Odds</th>
                    <th class="bg-[#028e6c] text-white p-2 border">Bet</th>
                    <th class="bg-[#028e6c] text-white p-2 border">
                      Commission
                    </th>
                    <th class="bg-[#028e6c] text-white p-2 border">Win/Lost</th>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="border p-2">
                        <input type="checkbox" name="print" id="print" />
                      </td>
                      <td class="border p-2">1</td>
                      <td class="border p-2 uppercase">
                        0013031B28666ll#35652
                      </td>
                      <td class="border p-2">straight[3]</td>
                      <td class="border p-2">12</td>
                      <td class="border p-2">1,000.00</td>
                      <td class="border p-2">0.00</td>
                      <td class="border p-2 text-red-500">-1,000.00</td>
                    </tr>
                    <tr>
                      <td class="border p-2 text-right pr-2" colspan="5">
                        Total
                      </td>
                      <td class="border p-2">1,000.00</td>
                      <td class="border p-2">0.00</td>
                      <td class="border p-2">-1,000.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <td class="font-bold text-center border p-1 text-red-500">-1,000.00</td>
      </tr>
      <tr class="bg-gray-100">
        <td class="font-bold text-right border p-1" colspan="6">Sub Total</td>
        <td class="font-bold text-center border p-1">1,000.00</td>
        <td class="font-bold text-center border p-1">1,000.00</td>
        <td class="font-bold text-center border p-1">0.00</td>
        <td class="font-bold text-center border p-1 text-red-500" colspan="2">
          -1,000.00
        </td>
      </tr>
      <tr class="bg-gray-100">
        <td class="font-bold text-right border p-1" colspan="6">Total</td>
        <td class="font-bold text-center border p-1">1,000.00</td>
        <td class="font-bold text-center border p-1">1,000.00</td>
        <td class="font-bold text-center border p-1">0.00</td>
        <td class="font-bold text-center border p-1" colspan="2">-1,000.00</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped></style>
