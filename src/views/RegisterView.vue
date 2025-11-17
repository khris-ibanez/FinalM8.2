<script setup>
import { ref } from 'vue';
import { useUserStore } from '@/stores/user';
//import { useRouter } from 'vue-router';
const handleSubmit = async () => {
    if (!email.value || password.value < 6) return alert('todos los campos son obligatorios');

    await userStore.registerUser(email.value, password.value);

    //router.push({ name: 'home' });

}

const email = ref('test1@gmail.com');
const password = ref('123456');
const userStore = useUserStore();
//const router = useRouter();

</script>
<template>
    <h1>Register</h1>
    <form @submit.prevent="handleSubmit">
        <input type="email" placeholder="email" v-model="email"></input>
        <input type="password" placeholder="password" v-model="password"></input>
        <button type="submit" :disabled="userStore.loadingUser">Crear usuario</button>
    </form>
</template>
<style scoped>
form {
  max-width: 360px;
  margin: 3rem auto;
  padding: 2rem 2.5rem;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 3px 10px rgb(0 0 0 / 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
}

input[type="email"],
input[type="password"] {
  display: block;
  width: 100%;
  padding: 0.5rem 0.75rem;
  margin-bottom: 1rem;
  border: 1px solid #bbb;
  border-radius: 5px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

input[type="email"]:focus,
input[type="password"]:focus {
  outline: none;
  border-color: #007bcc;
  box-shadow: 0 0 6px #007bccaa;
}

button {
  width: 100%;
  padding: 0.55rem 1rem;
  background-color: #007bcc;
  color: white;
  font-weight: 600;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

button:disabled {
  background-color: #a0a0a0;
  cursor: not-allowed;
}

button:hover:enabled {
  background-color: #005fa3;
}

h1 {
  text-align: center;
  margin-bottom: 1.75rem;
  font-weight: 700;
  color: #222;
}
</style>