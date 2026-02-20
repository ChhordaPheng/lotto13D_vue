<script setup lang="ts">
import { ref } from "vue";
import Transaction from "@/components/ButtonTransaction.vue";
import Calendar from "@/components/ButtonCalendar.vue";
import Currency from "@/components/ButtonCurrency.vue";
import BtnDay from "@/components/ButtonDay.vue";
import type { Transactions } from '../types/Transaction';
import transactionData  from '@/data/Transaction.json';
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const transactions = ref<Transactions[]>(transactionData);
const formatMoney = (value:number) => {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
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
      <BtnDay label="today" bgColor="bg-[#00809d]" />
      <BtnDay label="yesterday" bgColor="bg-orange-400" />
      <BtnDay label="week" bgColor="bg-red-500" />
    </div>
  </div>
  <!-- table  -->
  <table class="w-full mt-2">
    <thead>
      <tr>
        <th class="bg-green-700 text-white text-center p-2 border">{{ $t("transactionMenu.no") }}</th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("transactionMenu.transactionNo") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("transactionMenu.remark") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("transactionMenu.operateTime") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("transactionMenu.Tournover") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("transactionMenu.ValidTournover") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("transactionMenu.winLost") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("transactionMenu.commission") }}
        </th>
        <th class="bg-green-700 text-white text-center p-2 border">
          {{ $t("transactionMenu.balance") }}
        </th>
      </tr>
    </thead>
    <tbody v-for="transaction in transactions" :key="transaction.id">
      <tr class="hover:bg-yellow-50">
        <td class="font-bold text-center border p-1">{{ transaction.id }}</td>
        <td class="font-bold text-center border p-1">
          {{ transaction.id_transaction }}
        </td>
        <td class="font-bold text-center border p-1">
          {{ transaction.remark }}
        </td>
        <td class="font-bold text-center border p-1">{{ transaction.date }}</td>
        <td
          class="font-bold text-center border p-1 uppercase text-blue-700 underline cursor-pointer"
          v-for="(income, index) in transaction.incomes"
          :key="index"
        >
          <span>{{ formatMoney(income.money) }} {{ income.currency }}</span>
        </td>
        <td
          class="font-bold text-center border p-1 uppercase"
          v-for="(benefit, index) in transaction.benefits"
          :key="index"
        >
          <span>{{ formatMoney(benefit.money) }} {{ benefit.currency }}</span>
        </td>
        <td
          class="font-bold text-center border p-1 uppercase"
          v-for="(win_lose, index) in transaction.win_loses"
          :key="index"
        >
          <span :class=" win_lose.money < 0 ? 'text-red-500' : 'text-blue-500' ">{{ formatMoney(win_lose.money) }} {{ win_lose.currency }}</span>
        </td>
        <td
          class="font-bold text-center border p-1 uppercase"
          v-for="(comm, index) in transaction.comms"
          :key="index"
        >
          <span>{{ formatMoney(comm.money) }} {{ comm.currency }}</span>
        </td>
        <td
          class="font-bold text-center border p-1 uppercase"
          v-for="(balance, index) in transaction.balances"
          :key="index"
        >
          <span>{{ formatMoney(balance.money) }} {{ balance.currency }}</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped></style>
