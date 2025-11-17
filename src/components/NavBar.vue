<template>
  <nav>
    <router-link to="/">Home |</router-link>

    <h3>{{ userStore.userData?.email }}</h3>

    <button v-if="userStore.userData?.email" @click="userStore.logoutUser">
      Logout
    </button>

    <router-link v-if="!userStore.userData?.email" to="/register">
      Register |
    </router-link>
    <router-link v-if="!userStore.userData?.email" to="/login">
      Login
    </router-link>
  </nav>
</template>

<script setup>
import { useUserStore } from "@/stores/user";

const userStore = useUserStore();
</script>

<style scoped>
nav {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 0.8rem 1rem;
  background-color: #f5f5f5;
  border-bottom: 1px solid #ddd;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

nav a {
  color: #007bcc;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

nav a:hover {
  color: #005fa3;
  text-decoration: underline;
}

h3 {
  margin-left: auto;
  margin-right: 15px;
  font-weight: 600;
  color: #333;
  font-size: 1rem;
}

button {
  background-color: #007bcc;
  border: none;
  color: white;
  padding: 0.4rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #005fa3;
}

</style>
