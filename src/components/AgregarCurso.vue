<template>
  <div class="agregar-curso">
    
    <form @submit.prevent="handleAgregarCurso">
      <div>
        <label>Nombre:</label>
        <input v-model="nombre" placeholder="Nombre del curso" required />
      </div>
      <div>
        <label>Descripción:</label>
        <input v-model="descripcion" placeholder="Descripción" />
      </div>
      <div>
        <label>Duración:</label>
        <input v-model="duracion" placeholder="Duración" />
      </div>
      <div>
        <label>Precio:</label>
        <input type="number" v-model.number="precio" placeholder="Precio" />
      </div>
      <div>
        <button @click="emit('cerrar')">Cerrar</button>
        <button type="submit">Agregar Curso</button>
      </div>
      
    </form>
      </div>
</template>

<script setup>
import { ref} from "vue";
import { useDatabaseStore } from "@/stores/database";
import { defineEmits } from "vue";

const emit = defineEmits(['cerrar']);
const databaseStore = useDatabaseStore();

const nombre = ref("");
const descripcion = ref("");
const duracion = ref("");
const precio = ref(0);




const handleAgregarCurso = () => {
  if (!nombre.value) return; 

  databaseStore.addUrl(
    nombre.value,
    descripcion.value,
    duracion.value,
    precio.value
  );

  // Limpiar inputs después de agregar
  nombre.value = "";
  descripcion.value = "";
  duracion.value = "";
  precio.value = 0;

  emit('cerrar');
};
</script>

<style scoped>
.agregar-curso {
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

.agregar-curso div {
  margin-bottom: 1rem;
}

.agregar-curso label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.3rem;
  color: #444;
}

.agregar-curso input {
  width: 100%;
  padding: 0.4rem 0.6rem;
  border: 1px solid #bbb;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.agregar-curso input:focus {
  outline: none;
  border-color: #007bcc;
  box-shadow: 0 0 5px #007bccaa;
}

.agregar-curso button {
  padding: 0.5rem 1.2rem;
  border: none;
  border-radius: 4px;
  background-color: #007bcc;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-right: 0.5rem;
}

.agregar-curso button:hover {
  background-color: #005fa3;
}

.agregar-curso button:last-child {
  background-color: #6c757d;
}

.agregar-curso button:last-child:hover {
  background-color: #5a6268;
}
</style>