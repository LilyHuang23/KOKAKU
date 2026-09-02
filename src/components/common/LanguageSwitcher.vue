<template>
  <el-dropdown @command="changeLanguage">
    <span class="language-switcher">
      <el-icon><Connection /></el-icon>
      <span class="current-lang">{{ currentLangLabel }}</span>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item command="zh-TW">繁體中文</el-dropdown-item>
        <el-dropdown-item command="en">English</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Connection } from '@element-plus/icons-vue'

const { locale } = useI18n()

const currentLangLabel = computed(() => {
  return locale.value === 'zh-TW' ? '中' : 'EN'
})

const changeLanguage = (lang) => {
  locale.value = lang
  localStorage.setItem('language', lang)
}
</script>

<style scoped>
.language-switcher {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  cursor: pointer;
  color: var(--text-primary);
  transition: color var(--transition-fast);
  padding: 0.25rem 0.5rem;
}

.language-switcher:hover {
  color: var(--primary-color);
}

.current-lang {
  font-weight: 500;
  font-size: 0.875rem;
}
</style>
