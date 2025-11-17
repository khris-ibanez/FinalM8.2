<script setup>
import { useDatabaseStore } from '@/stores/database';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const databaseStore = useDatabaseStore();

// Campos del curso
const nombre = ref('');
const descripcion = ref('');
const duracion = ref('');
const precio = ref(0);

const handleSubmit = () => {
  databaseStore.updateUrl(
    route.params.id,
    nombre.value,
    descripcion.value,
    duracion.value,
    precio.value
  );
};

onMounted(async () => {
  const curso = await databaseStore.leerUrl(route.params.id);
  if (curso) {
    nombre.value = curso.nombre || '';
    descripcion.value = curso.descripcion || '';
    duracion.value = curso.duracion || '';
    precio.value = curso.precio || 0;
  }
});
</script>

<template>
  <h1>Editar Curso</h1>
    <form @submit.prevent="handleSubmit">
      <div>
        <label>Nombre:</label>
        <input type="text" v-model="nombre" placeholder="Nombre del curso" required />
      </div>
      <div>
        <label>Descripción:</label>
        <input type="text" v-model="descripcion" placeholder="Descripción" />
      </div>
      <div>
        <label>Duración:</label>
        <input type="text" v-model="duracion" placeholder="Duración" />
      </div>
      <div>
        <label>Precio:</label>
        <input type="number" v-model.number="precio" placeholder="Precio" />
      </div>
      <button type="submit">Editar</button>
    </form>
</template>

<style scoped>
form {
  max-width: 500px;
  margin: 2rem auto;
  padding: 1.5rem;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
}

form div {
  margin-bottom: 1.2rem;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.4rem;
  color: #444;
}

input {
  width: 100%;
  padding: 0.4rem 0.6rem;
  border: 1px solid #bbb;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

input:focus {
  outline: none;
  border-color: #007bcc;
  box-shadow: 0 0 5px #007bccaa;
}

button {
  padding: 0.5rem 1.2rem;
  border: none;
  border-radius: 4px;
  background-color: #007bcc;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #005fa3;
}

</style>
