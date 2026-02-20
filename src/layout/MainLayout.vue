<template>
    <div class="w-full h-[100dvh] flex overflow-hidden">
        <aside class="bg-[rgb(0,21,41)] h-full w-[7%] max-w-28 flex flex-col justify-between">
            <Sidebar />
        </aside>
        <main class="flex w-full flex-col">
            <nav class="w-full flex border">
                <Navbar />
            </nav>
            <div class="h-[calc(100%-90px)]">
                <router-view/> 
            </div>
        </main>
    </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import Sidebar from '../components/Sidebar.vue';
import Navbar from '../components/Navbar.vue';
</script>

<style lang="scss" scoped></style>