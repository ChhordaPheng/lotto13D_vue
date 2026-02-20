<script setup lang="ts">
import { ref } from "vue";
import  router from '../router'
const ModalLogOut = ref(false);
function CloseModalLogOut() {
    ModalLogOut.value = false;
}
function GotoLogOut() {
    router.push('/');
}
</script>

<template>
  <div class="">
    <router-link to="/mainlayout/home"
      class="py-1 mb-3 border-b border-[#283745] flex justify-center items-center hover:bg-slate-700"
    >
      <div class="lg:p-1 2xl:py-5">
        <img src="../assets/logo.png" alt="logo" />
      </div>
    </router-link>
    <router-link to="/mainlayout/home"
      class="pb-2 grid justify-center items-center text-center hover:bg-slate-700"
    >
      <div class="p-1">
        <img
          class="pb-3"
          src="/public/OthersLogo/roulate.svg"
          alt="spin"
        />
        <p class="text-white font-medium">Roulette <br />13D</p>
      </div>
    </router-link>
    <router-link to="/mainview/cock"
      class="pb-4 grid justify-center items-center text-center hover:bg-slate-700"
    >
      <div class="p-1">
        <img
          class="pb-3"
          src="/public/OthersLogo/keno.svg"
          alt="spin"
        />
        <p class="text-white font-medium">Keno</p>
      </div>
    </router-link>
    <router-link to="/mainview/cock"
      class="py-1 grid justify-center items-center text-center hover:bg-slate-700"
    >
      <div class="p-1">
        <img
          class="pb-3"
          src="/public/OthersLogo/cockfight.svg"
          alt="spin"
        />
        <p class="text-white font-medium">
          Cock <br />
          Fight
        </p>
      </div>
    </router-link>
  </div>
  <button
    @click="ModalLogOut = true"
    class="flex items-center justify-center text-white mt-auto hover:bg-slate-700 p-3"
  >
    <p>Logout</p>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      aria-hidden="true"
      role="img"
      width="1.23em"
      height="1em"
      viewBox="0 0 1568 1280"
      class="ml-2"
      style="visibility: visible"
    >
      <path
        fill="currentColor"
        d="M640 1184q0 4 1 20t.5 26.5t-3 23.5t-10 19.5t-20.5 6.5H288q-119 0-203.5-84.5T0 992V288Q0 169 84.5 84.5T288 0h320q13 0 22.5 9.5T640 32q0 4 1 20t.5 26.5t-3 23.5t-10 19.5T608 128H288q-66 0-113 47t-47 113v704q0 66 47 113t113 47h312l11.5 1l11.5 3l8 5.5l7 9zm928-544q0 26-19 45l-544 544q-19 19-45 19t-45-19t-19-45V896H448q-26 0-45-19t-19-45V448q0-26 19-45t45-19h448V96q0-26 19-45t45-19t45 19l544 544q19 19 19 45"
      ></path>
    </svg>
  </button>
  <!-- modal log out  -->
  <div v-if="ModalLogOut" class="bg-black bg-opacity-60 fixed inset-0 z-30 flex justify-center items-center">
    <div class="bg-white p-5 rounded-lg w-4/12">
        <p class="text-black font-bold uppercase text-2xl">logout</p>
        <p class="text-black mt-3 text-lg">Do you want to logout?</p>
        <div class="flex mt-3 justify-end">
            <button @click="CloseModalLogOut" class=" px-3 py-1 bg-gray-500 rounded-sm text-white">Cancel</button>
            <button @click="GotoLogOut" class="bg-[#f14668] px-3 py-1 rounded-sm text-white ml-2">Logout</button>
        </div>
    </div>
  </div>
</template>

<style scoped></style>
