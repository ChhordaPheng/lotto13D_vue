<script setup lang="ts">
import { ref } from "vue";
import LanguageButton from "../components/ButtonLanguage.vue";
import MusicButton from "../components/ButtonMusic.vue";
import { avatarData } from "@/data/Avatar";
import type { Avatar } from "../types/Navbar";
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();
const open = ref(false);
const activeTap = ref(true);
const submitAction = () => {
  open.value = false;
};
//settign
const showSetting = ref(false);
function closeSetting() {
  showSetting.value = false;
}
// change language
function setLocale(lang: string) {
  locale.value = lang;
}

// active on navbar

const active = ref("home");
const setActive = (item: string) => {
  active.value = item;
  if (item === 'fullScreen') {
    toggleFullscreen();
  }
};

// full screen 

const toggleFullscreen = () => {
  const docElm = document.documentElement as HTMLElement & {
    webkitRequestFullscreen?: () => void;
    mozRequestFullScreen?: () => void;
    msRequestFullscreen?: () => void;
  };

  if (!document.fullscreenElement) {
    if (docElm.requestFullscreen) {
      docElm.requestFullscreen();
    } else if (docElm.webkitRequestFullscreen) { // Chrome, Safari, Opera
      docElm.webkitRequestFullscreen();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) { // Chrome, Safari, Opera
      document.webkitExitFullscreen();
    }
  }
};

// active on pop up profile

const activePopUp = ref("profile");
const setActivePopUp = (data: any) => {
  data.value = data;
};

// dialog Notification

const showPopup = ref(false);

function closePopup() {
  showPopup.value = false;
}

// dialog profile

const showModel = ref(false);

// change avata

// Reactive state variables
const selectedAvatar = ref<Avatar>();
const confirmedAvatar = ref<Avatar>();
const visible = ref(false);

const avatars = ref<Avatar[]>(avatarData);
const image = ref(avatars.value[0].imgPath);

// Function to select an avatar
function selectAvatar(avatar: Avatar) {
  selectedAvatar.value = avatar;
}

// Function to confirm the selected avatar
function confirmAvatar() {
  if (selectedAvatar.value) {
    confirmedAvatar.value = selectedAvatar.value;
    visible.value = false;
    image.value = confirmedAvatar.value?.imgPath;
  }
}
function closeModel() {
  visible.value = false;
}


</script>

<template>
  <div class="bg-green-200 w-full border">
    <!-- navbar  -->
    <nav class="bg-white border-gray-200 h-[90px]">
      <div class="flex flex-wrap items-center justify-between">
        <div class="flex items-center p-2">
          <button class="mr-2" @click="visible = true">
            <img
              :src="image"
              class="h-16 w-16 rounded-full border-2 border-green-700"
              alt="profile"
            />
          </button>

          <span
            class="self-center whitespace-nowrap text-black uppercase font-bold"
          >
            <p class="text-2xl">ittestaa002</p>
            <p class="text-lg">224,000,00 khr</p>
          </span>
        </div>
        <button
          data-collapse-toggle="navbar-default"
          type="button"
          class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span class="sr-only">Open main menu</span>
        </button>
        <div class="hidden w-full md:block md:w-auto" id="navbar-default">
          <ul class="flex">
            <li
              @click="setActive('home')"
              :class="[
                'flex items-center justify-center w-[100px] h-[92px]',
                active === 'home'
                  ? 'bg-[rgb(229,241,237)] border-b-2 border-b-[#72b49c]'
                  : 'hover:bg-[rgb(229,241,237)] border-b-2 hover:border-b-[#72b49c]',
              ]"
            >
              <router-link
                to="/mainlayout/home"
                class="block text-black font-medium"
                aria-current="page"
              >
                <img src="/MenuIcon/Home.svg" alt="home" />
                <p class="text-[14px] pt-2">{{ $t("menu.home") }}</p>
              </router-link>
            </li>
            <li
              @click="setActive('roulette')"
              :class="[
                'flex items-center justify-center w-[100px] h-[92px]',
                active === 'roulette'
                  ? 'bg-[rgb(229,241,237)] border-b-2 border-b-[#72b49c]'
                  : 'hover:bg-[rgb(229,241,237)] border-b-2 hover:border-b-[#72b49c]',
              ]"
            >
              <router-link
                to="/mainlayout/roulette"
                class="flex flex-col items-center text-black font-medium"
                aria-current="page"
              >
                <img src="/MenuIcon/Rolette.svg" alt="roulete" />
                <p class="text-[14px] pt-3">{{ $t("menu.roulette") }}</p>
              </router-link>
            </li>
            <li
              @click="setActive('transactions')"
              :class="[
                'flex items-center justify-center w-[100px] h-[92px]',
                active === 'transactions'
                  ? 'bg-[rgb(229,241,237)] border-b-2 border-b-[#72b49c]'
                  : 'hover:bg-[rgb(229,241,237)] border-b-2 hover:border-b-[#72b49c]',
              ]"
            >
              <router-link
                to="/mainlayout/transaction"
                class="flex flex-col items-center text-black font-medium"
                aria-current="page"
              >
                <img src="/public/MenuIcon/Transaction.svg" alt="" />
                <p class="text-[14px] pt-2">{{ $t("menu.transaction") }}</p>
              </router-link>
            </li>
            <li
              @click="setActive('statements')"
              :class="[
                'flex items-center justify-center w-[100px] h-[92px]',
                active === 'statements'
                  ? 'bg-[rgb(229,241,237)] border-b-2 border-b-[#72b49c]'
                  : 'hover:bg-[rgb(229,241,237)] border-b-2 hover:border-b-[#72b49c]',
              ]"
            >
              <router-link
                to="/mainlayout/stratement"
                class="flex flex-col items-center text-black font-medium"
                aria-current="page"
              >
                <img src="/public/MenuIcon/Statement.svg" alt="statement" />
                <p class="text-[14px] pt-2">{{ $t("menu.statement") }}</p>
              </router-link>
            </li>
            <li
              @click="setActive('results')"
              :class="[
                'flex items-center justify-center w-[100px] h-[92px]',
                active === 'results'
                  ? 'bg-[rgb(229,241,237)] border-b-2 border-b-[#72b49c]'
                  : 'hover:bg-[rgb(229,241,237)] border-b-2 hover:border-b-[#72b49c]',
              ]"
            >
              <router-link
                to="/mainlayout/result"
                class="flex flex-col items-center text-black font-medium"
                aria-current="page"
              >
                <img src="/MenuIcon/Result.svg" alt="" />
                <p class="text-[14px] pt-2">{{ $t("menu.results") }}</p>
              </router-link>
            </li>
            <li
              @click="setActive('setting')"
              :class="[
                'flex items-center justify-center w-[100px] h-[92px]',
                active === 'setting'
                  ? 'bg-[rgb(229,241,237)] border-b-2 border-b-[#72b49c]'
                  : 'hover:bg-[rgb(229,241,237)] border-b-2 hover:border-b-[#72b49c]',
              ]"
            >
              <button
                class="flex flex-col items-center text-black font-medium"
                aria-current="page"
                @click="showSetting = true"
              >
                <img src="/MenuIcon/Setting.svg" alt="" />
                <p class="text-[14px] pt-2">{{ $t("menu.setting") }}</p>
              </button>
            </li>
            <li
              @click="setActive('notification')"
              :class="[
                'flex items-center justify-center w-[100px] h-[92px]',
                active === 'notification'
                  ? 'bg-[rgb(229,241,237)] border-b-2 border-b-[#72b49c]'
                  : 'hover:bg-[rgb(229,241,237)] border-b-2 hover:border-b-[#72b49c]',
              ]"
            >
              <button
                @click="showPopup = true"
                class="btn relative flex flex-col items-center text-black font-medium"
                aria-current="page"
              >
                <img
                  src="/public/MenuIcon/Notification.svg"
                  alt="notification"
                />
                <p class="text-[14px] pt-2">{{ $t("menu.notification") }}</p>
              </button>

              <!-- Dialog for Notifications -->
              <div
                v-if="showPopup"
                class="fixed inset-0 z-30 bg-black bg-opacity-80 flex items-center justify-center"
              >
                <!-- Popup Content -->
                <div
                  class="bg-white rounded-lg shadow-lg w-7/12 h-[60%]"
                  @click="closePopup"
                >
                  <div
                    class="flex justify-between px-5 h-12 items-center border-b border-b-gray-500 w-full"
                  >
                    <p class="font-bold text-green-700">notifications</p>
                    <button
                      class="text-red-500 font-medium text-2xl"
                      @click="closePopup"
                    >
                      x
                    </button>
                  </div>
                  <div
                    class="flex justify-center items-center w-full h-[calc(100%-15%)]"
                  >
                    <div class="text-center">
                      <img
                        class="max-w-[70px] h-auto mx-auto"
                        src="/OthersLogo/noData.svg"
                        alt="no data"
                      />
                      <p class="font-bold text-gray-400">No Data</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li
              @click="setActive('fullScreen')"
              :class="[
                'flex items-center justify-center w-[100px] h-[92px]',
                active === 'fullScreen'
                  ? 'bg-[rgb(229,241,237)] border-b-2 border-b-[#72b49c]'
                  : 'hover:bg-[rgb(229,241,237)] border-b-2 hover:border-b-[#72b49c]',
              ]"
            >
              <div ref="fullscreenElement">
                <button
                  class="flex flex-col items-center text-black font-medium"
                  aria-current="page"
                >
                  <img src="/public/MenuIcon/Full.svg" alt="fullScreen" />
                  <p class="text-[14px] pt-2">{{ $t("menu.fullScreen") }}</p>
                </button>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <!-- Dialog for profile -->
    <div
      v-if="visible"
      class="fixed inset-0 ml-[0px] z-30 bg-black bg-opacity-80 flex items-center justify-center"
    >
      <!-- Popup Content -->
      <div class="rounded-lg shadow-lg w-6/12">
        <div
          class="text-white font-bold text-3xl text-center bg-[#028e6c] rounded-t-xl flex py-5 justify-between items-center"
        >
          <p class="w-[96%] pl-10">Setting</p>
          <button
            type="button"
            class="bg-green-800 mr-5 text-lg rounded-full w-[23px] pb-1 h-[23px] flex justify-center items-center"
            @click="closeModel"
          >
            x
          </button>
        </div>
        <div class="bg-white p-4">
          <ul class="flex h-[36px] border-b border-gray-400 w-full">
            <li>
              <a
                @click="activeTap = true"
                href="#"
                :class="{
                  'font-bold p-3 border-b border-blue-700 text-blue-700 ':
                    activeTap,
                  'font-bold p-3 text-black  border-b  hover:border-black':
                    !activeTap,
                }"
              >
                Pictures
              </a>
            </li>
            <li>
              <a
                @click="activeTap = false"
                href="#"
                :class="{
                  'font-bold p-3 border-b border-blue-700 text-blue-700':
                    !activeTap,
                  'font-bold p-3 text-black border-b hover:border-black':
                    activeTap,
                }"
              >
                Password
              </a>
            </li>
          </ul>
          <div v-if="activeTap" class="flex w-full justify-between py-4">
            <div
              class="w-[65%] bg-[#f1f3e6] rounded-sm flex flex-row justify-evenly items-center"
            >
              <div
                v-for="avatar in avatars"
                :key="avatar.id"
                @click="selectAvatar(avatar)"
                :alt="avatar.alt"
                :class="[
                  'avatar rounded-full shadow-lg max-w-60px max-h-60px bg-[#ccc] border-2 border-white',
                  selectedAvatar?.id === avatar.id
                    ? 'bg-[#00D1B2]'
                    : 'bg-gray-300',
                ]"
              >
                <img
                  :src="avatar.imgPath"
                  class="h-16 w-16 rounded-full"
                  :alt="avatar.alt"
                />
              </div>
            </div>
            <!-- picture  -->
            <div class="bg-slate-100 w-[33%] p-4">
              <div class="flex justify-center py-2 border-b border-gray-500">
                <!-- profile img  -->
                <div
                  class="avatar rounded-full border-b shadow-lg max-w-60px max-h-60px bg-[#ccc] border-2 border-white"
                >
                  <img
                    @click="visible = false"
                    :src="selectedAvatar?.imgPath"
                    class="h-16 w-16 rounded-full"
                    alt="profile"
                  />
                </div>
              </div>
              <p
                class="id uppercase text-center font-bold py-2 border-b border-gray-500"
              >
                id: ittestaa002
              </p>
              <p class="id uppercase text-center font-bold pt-2">balance:</p>
              <p class="id uppercase font-bold pb-2 border-b border-gray-500">
                khr : 161,000.00
              </p>
              <p class="id uppercase text-center font-bold pt-2">Email:</p>
            </div>
          </div>
          <!-- password  -->
          <div v-else class="p-4">
            <form>
              <label for="oldPassword" class="font-bold">Old password</label
              ><br />
              <input
                class="border border-green-400 w-full rounded p-2 my-3 focus:border-green-500 focus:ring focus:ring-green-200 focus:outline-none"
                type="password"
                id="oldPassword"
                placeholder="password"
              />
              <label for="newPassword" class="font-bold">New password</label
              ><br />
              <input
                class="border border-green-400 w-full rounded p-2 my-3 focus:border-green-500 focus:ring focus:ring-green-200 focus:outline-none"
                type="password"
                id="newPassword"
                placeholder="password"
              />
              <label for="confirmPassword" class="font-bold"
                >Confirm password</label
              ><br />
              <input
                class="border border-green-400 w-full rounded p-2 my-3 focus:border-green-500 focus:ring focus:ring-green-200 focus:outline-none"
                type="password"
                id="confirmPassword"
                placeholder="password"
              />
            </form>
          </div>
        </div>
        <div class="flex justify-center bg-[#028e6c] rounded-b-lg py-5">
          <button
            type="button"
            class="mr-3 inline-flex w-full justify-center rounded-md bg-[rgb(241,70,104)] hover:bg-[rgb(240, 58, 95)0] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-red-500 sm:ml-3 sm:w-auto"
            @click="closeModel"
          >
            Cancel
          </button>
          <button
            type="button"
            class="mt-3 inline-flex w-full justify-center rounded-md bg-[rgb(72,199,142)] hover:bg-[rgb(100, 196, 200)] border-none px-5 py-3 text-sm font-semibold text-white sm:mt-0 sm:w-auto"
            @click="confirmAvatar"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
    <!-- Dialog for Setting  -->
    <div
      v-if="showSetting"
      class="fixed inset-0 z-30 bg-black bg-opacity-80 flex items-center justify-center"
    >
      <div>
        <div
          class="text-white font-bold text-3xl text-center bg-[#028e6c] rounded-t-xl flex py-5 justify-between items-center"
        >
          <p class="w-[96%] pl-10">Setting</p>
          <button
            type="button"
            class="bg-green-900 mr-5 text-lg rounded-full w-[23px] pb-1 h-[23px] flex justify-center items-center"
            @click="closeSetting"
          >
            x
          </button>
        </div>

        <div class="bg-white px-3 py-7">
          <div class="flex items-center mb-3">
            <label for="language" class="font-bold w-24">language</label>
            <LanguageButton />
          </div>
          <div class="flex items-center mb-3">
            <label for="language" class="font-bold w-24">music</label>
            <MusicButton />
          </div>
          <div class="flex items-center mb-3">
            <label for="language" class="font-bold w-24">music</label>
            <div class="slidecontainer">
              <input
                class="w-[380px]"
                type="range"
                min="1"
                max="1000"
                value="50"
              />
            </div>
          </div>
          <div class="flex items-center mb-3">
            <label for="language" class="font-bold w-24">volume</label>
            <div class="slidecontainer">
              <input
                class="w-[380px]"
                type="range"
                min="1"
                max="500"
                value="50"
              />
            </div>
          </div>
          <div class="flex items-center mb-3">
            <label for="language" class="font-bold w-24">voice</label>
            <div class="slidecontainer">
              <input
                class="w-[380px]"
                type="range"
                min="1"
                max="500"
                value="50"
              />
            </div>
          </div>
          <div class="flex items-center">
            <label for="language" class="font-bold w-24">special bet</label>
            <div class="slidecontainer">
              <input type="checkbox" />
            </div>
          </div>
        </div>
        <div class="flex justify-center bg-[#028e6c] py-5">
          <button
            type="button"
            class="mr-3 inline-flex w-full justify-center rounded-md bg-[rgb(241,70,104)] hover:bg-[rgb(240, 58, 95)0] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-red-500 sm:ml-3 sm:w-auto"
            @click="closeSetting"
          >
            Cancel
          </button>
          <button
            type="button"
            class="mt-3 inline-flex w-full justify-center rounded-md bg-[rgb(72,199,142)] hover:bg-[rgb(100, 196, 200)] border-none px-5 py-3 text-sm font-semibold text-white sm:mt-0 sm:w-auto"
            @click="closeSetting"
            ref="cancelButtonRef"
          >
            Conirm
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
