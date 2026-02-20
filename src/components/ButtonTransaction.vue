<script setup lang="ts">

</script>

<template>

    <form class="w-36">
        <div class="relative">
            <select id="transaction"
                class="bg-gray-50 border border-gray-300 text-base rounded-sm block w-full p-1.5 appearance-none placeholder-gray-400 focus:border-blue-800 focus:outline focus:outline-[2px] focus:outline-blue-200 pr-10">
                <option selected>All</option>
                <option value="Withdrawal">Withdrawal</option>
                <option value="Transfer">Transfer</option>
                <option value="Commission">Commission</option>
                <option value="Bonus">Bonus</option>
                <option value="Balance">Balance</option>
            </select>
            <div class="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <svg class="w-5 h-5  text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </div>
        </div>
    </form>

</template>

<style scoped></style>
