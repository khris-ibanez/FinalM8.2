<script setup>
import { RouterView } from 'vue-router'
import { useUserStore } from './stores/user';
import NavBar from './components/NavBar.vue';

const userStore = useUserStore();
</script>

<template>
  
  <NavBar/>
  <RouterView />
</template>

<style scoped></style>