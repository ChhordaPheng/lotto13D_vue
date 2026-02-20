<script setup lang="ts">
import { ref } from "vue";
import Transaction from "@/components/ButtonTransaction.vue";
import Calendar from "@/components/ButtonCalendar.vue";
import Currency from "@/components/ButtonCurrency.vue";
import BtnDay from "@/components/ButtonDay.vue";
import type { ResultsType } from "../types/Result";
import resultData from '@/data/Result.json'
import { useI18n } from "vue-i18n";

const t = useI18n;
const results = ref<ResultsType[]>(resultData);
    
</script>

<template>
    <div class="flex justify-between pl-2 mt-2">
        <div class="flex items-center">
            <p class="pr-1 font-bold">Date :</p>
            <Calendar />
        </div>
        <div class="">
            <BtnDay label="Today" bgColor="bg-[#00809d]" />
            <BtnDay label="Yesterday" bgColor="bg-orange-400" />
        </div>
    </div>
    <!-- table  -->
    <table class="w-full mt-2">
        <thead>
            <tr>
                <th class="bg-green-700 text-white text-center p-2 border">
                    {{ $t("result.no") }}
                </th>
                <th class="bg-green-700 text-white text-center p-2 border">
                    {{ $t("result.roundingNo") }}
                </th>
                <th class="bg-green-700 text-white text-center p-2 border">
                    {{ $t("result.date") }}
                </th>
                <th class="bg-green-700 text-white text-center p-2 border">
                    {{ $t("result.result") }}
                </th>
                <th class="bg-green-700 text-white text-center p-2 border">
                    {{ $t("result.redBlack") }}
                </th>
                <th class="bg-green-700 text-white text-center p-2 border">
                    {{ $t("result.column") }}
                </th>
                <th class="bg-green-700 text-white text-center p-2 border">
                    {{ $t("result.playing") }}
                </th>
            </tr>
        </thead>
        <tbody>
            <tr class="bg-gray-100" v-for="(result, index) in results" :key="index">
                <td class="font-bold text-center border p-2">{{ result.id }}</td>
                <td class="font-bold text-center border p-2 uppercase">
                    {{ result.user_id }}
                </td>
                <td class="font-bold text-center border p-2">{{ result.date }}</td>
                <td class="font-bold flex items-center justify-center border p-2 text-white">
                    <div v-if="!result.status"
                        :class="result.result === 0 ? 'bg-green-600' : (result.result < 6 ? 'bg-red-500' : 'bg-black')"
                        class="rounded-full w-[32px] h-[32px] justify-center items-center flex">
                        {{ result.result }}
                    </div>
                    <div v-else class="text-[#deb32f]">{{ $t("result.playing") }}</div>
                </td>
                <td class="font-bold text-center border p-2 capitalize">
                    <div v-if="!result.status">{{ result.result === 0 ? '-' : result.color }}</div>
                    <div v-else class="text-[#deb32f]">{{ $t("result.playing") }}</div>
                </td>
                <td class="font-bold text-center border p-2 capitalize">
                    <div v-if="!result.status">{{ result.result === 0 ? '-' : result.odd_event }}</div>
                    <div v-else class="text-[#deb32f]">{{ $t("result.playing") }}</div>
                </td>
                <td class="font-bold text-center border p-2 ">
                    <div v-if="!result.status" class="uppercase">{{ result.result === 0 ? '-' : result.column }}</div>
                    <div v-else class="text-[#deb32f]">{{ $t("result.playing") }}</div>
                </td>
            </tr>
        </tbody>
    </table>
</template>

<style scoped></style>
