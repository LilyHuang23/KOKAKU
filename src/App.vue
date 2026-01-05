<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// Initialize auth state
onMounted(() => {
  userStore.initAuth()
})
</script>

<style>
#app {
  min-height: 100vh;
}
</style>
