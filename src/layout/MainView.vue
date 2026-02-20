<template>
    <div class="w-full h-[100dvh] flex overflow-hidden">
        <aside class="bg-[rgb(0,21,41)] h-full w-[7%] max-w-28 flex flex-col justify-between">
            <Sidebar />
        </aside>
        <main class="flex w-full flex-col">
            <div class="h-full">
                <router-view/> 
            </div>
        </main>
    </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import Sidebar from '../components/Sidebar.vue';
</script>

<style lang="scss" scoped></style>