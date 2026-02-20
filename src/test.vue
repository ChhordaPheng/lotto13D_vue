<script setup lang="ts">
const { locale } = useI18n();
const activeLanguage = ref<string>('km');
const langList = [
  {
    id: 2,
    key: 'en',
    text: 'English',
    subtitle: 'UK'
  },
  {
    id: 1,
    key: 'km',
    text: 'ខ្មែរ',
    subtitle: 'Khmer'
  }
];
const changeLanguage = (key: string) => {
  locale.value = key;
  activeLanguage.value = key;
};
</script>

<template>
  <div>
    <div v-for="lang in langList" :key="lang.id">
      <button 
        :class="{ active: lang.key === activeLanguage }"
        @click="changeLanguage(lang.key)"
      >
        {{ lang.text }} ({{ lang.subtitle }})
      </button>
    </div>
    
    <p>{{ $t('login.username') }}</p>
  </div>
</template>

<style scoped>
.active {
  color: red;
}
</style>