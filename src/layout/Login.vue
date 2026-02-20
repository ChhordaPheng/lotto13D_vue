<script setup lang="ts">
import router from "../router";
import { ref } from "vue";
import { useI18n } from "vue-i18n";
const { t, locale } = useI18n();

const AdminUsername = "dada";
const AdminPassword = "12345";
const InputUsername = ref("");
const InputPassword = ref("");
const loginError = ref(false);
const passwordVisible = ref(false);
const handleLogin = () => {
  if (
    InputUsername.value === AdminUsername &&
    InputPassword.value === AdminPassword
  ) {
    router.push("/mainlayout/home");
    loginError.value = false;
  } else {
    loginError.value = true;
  }
};
const activeLanguage = ref("kh");
const setActiveLanguage = (item: string) => {
  activeLanguage.value = item;
  setLocale(item);
};
// change language 
function setLocale(lang: string) {
  locale.value = lang;
}
</script>

<template>
  <div
    class="h-screen relative overflow-hidden w-full bg-cover bg-no-repeat"
    style="
      background-image: url('http://mt-roulette13d.com/assets/login_bg-DSWwvlg4.png');
    "
  >
    <div class="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

    <div class="relative z-10 flex items-center justify-center h-full">
      <div class="">
        <div class="flex absolute right-0 top-5">
          <button
            @click="setActiveLanguage('kh')"
            :class="[
              'w-[50px] h-[50px]',
              activeLanguage === 'kh' ? 'bg-yellow-500 rounded-full' : '',
            ]"
          >
            <img
              class="cursor-pointer w-[60px] border-2 border-transparent rounded-full"
              src="../assets/kh.png"
              alt="khmer-flag"
            />
          </button>
          <button
            @click="setActiveLanguage('en')"
            :class="[
              'mx-3 w-[50px] h-[50px]',
              activeLanguage === 'en' ? 'bg-yellow-500 rounded-full' : '',
            ]"
          >
            <img
              class="cursor-pointer w-[60px] border-2 border-transparent rounded-full"
              src="../assets/en.png"
              alt="en-flag"
            />
          </button>
        </div>
        <div class="h-screen w-full flex items-center justify-center">
          <form class="w-[430px]" @submit.prevent="handleLogin">
            <div
              class="bg-[rgb(43,26,58,0.9)] p-12 rounded-lg border border-yellow-300 shadow-[0 5px 25px #57309c] p-4 rounded"
            >
              <div class="mt-[-45px]">
                <div class="flex items-center justify-center">
                  <img
                    class="w-2/4 mx-0"
                    src="http://mt-roulette13d.com/src/assets/images/login/login1.png"
                    alt="avatar"
                  />
                </div>
                <div class="flex items-center justify-center">
                  <h2 class="text-white mt-[-65px] font-black text-xl">
                    MT369
                  </h2>
                </div>
              </div>
              <!-- username  -->
              <div class="relative mt-10">
                <label
                  for="username"
                  class="absolute top-0 left-0 text-cyan-300 text-sm transform -translate-y-2 translate-x-2 bg-transparent"
                  >{{ $t("login.username") }}</label
                >
                <input
                  type="text"
                  id="username"
                  v-model="InputUsername"
                  class="w-full h-12 bg-gray-900 text-white px-[15px] uppercase py-[10px] border border-gray-700 focus:outline-none border-none"
                />
              </div>
              <!-- password  -->
              <div class="relative my-10">
                <label
                  for="username"
                  class="absolute top-0 left-0 text-cyan-300 text-sm transform -translate-y-2 translate-x-2 bg-transparent"
                  >{{ $t("login.password") }}</label
                >
                <input
                  :type="passwordVisible ? 'text' : 'password'"
                  id="password"
                  v-model="InputPassword"
                  class="w-full h-12 bg-gray-900 text-white px-[15px] py-[10px] border border-gray-700 focus:outline-none border-none"
                />
              </div>
              <!-- btn  -->
              <div class="flex justify-between">
                <button
                  type="submit"
                  class="sign-in animated-button button hover:rounded-md transition-[2s] focus:outline-none hover:bg-[#673ab7] hover:shadow-[0_0_5px_#000_inset,0_0_5px_#da04ff,0_0_25px_#da04ff,0_0_50px_#da04ff,0_0_100px_#da04ff] p-6 focus:ring-gray-100 font-medium border-none text-sm px-5 py-2.5 me-2 mb-2 uppercase text-orange-400 bg-[rgb(26,15,32)] tracking-[2px]"
                >
                  sign in
                </button>
                <div class="mb-4 flex items-center">
                  <input
                    v-model="passwordVisible"
                    id="show-password"
                    type="checkbox"
                    class="mr-2"
                  />
                  <label for="show-password" class="text-white"
                    >show password</label
                  >
                </div>
              </div>
            </div>
            <div class="text-red-500" v-if="loginError">
              Incorrect password . Please try again .
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sign-in {
  position: relative;
  box-shadow: 0 20px 35px rgba(0, 0, 0, 0.3);
  border-radius: 5px;
  overflow: hidden;
  background-color: #1c1b29;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.sign-in:before {
  content: "";
  background-image: conic-gradient(#e56bf9 20deg, transparent 120deg);
  height: 300%;
  width: 200%;
  position: absolute;
  left: -50%;
  top: -90%;
  animation: rotate 3s infinite linear;
}

.sign-in:after {
  content: "sign in";
  height: 94%;
  width: 94%;
  position: absolute;
  background-color: #1c1b29;
  border-radius: 5px;
  top: 3%;
  left: 3%;
  display: grid;
  place-items: center;
  font-size: 16px;
  letter-spacing: 3px;
}

.sign-in:active {
  transform: scale(0.97);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

@keyframes rotate {
  100% {
    transform: rotate(-360deg);
  }
}
</style>
