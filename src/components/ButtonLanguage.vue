<script setup lang="ts">
import { useI18n } from 'vue-i18n';
const { locale } = useI18n();

// Function to handle locale change based on selection
function handleLocaleChange(event: Event) {
  const selectElement = event.target as HTMLSelectElement;
  const selectedLocale = selectElement.value;
  setLocale(selectedLocale);
}

// Function to set the locale
function setLocale(lang: string) {
  locale.value = lang;
}

</script>

<template>
    <form class="w-22">
        <div class="relative">
            <select id="countries"
             @change="handleLocaleChange"
                class="bg-gray-50 border uppercase border-gray-300 text-base rounded-sm block w-full p-1.5 appearance-none placeholder-gray-400 focus:border-blue-800 focus:outline focus:outline-[2px] focus:outline-blue-200 pr-10">
                <option value="kh" >ភាសាខ្មែរ</option>
                <option value="en" selected>English</option>
                <option value="CA">ภาษาไทย</option>
                <option value="FR">tiếng Việt</option>
                <option value="DE">中文</option>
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
