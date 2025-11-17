<script setup>
import { useUserStore } from "@/stores/user";
import { useDatabaseStore } from "@/stores/database";
import { ref } from "vue";
import router from "@/router";
import AgregarCurso from "@/components/AgregarCurso.vue";

const userStore = useUserStore();
const databaseStore = useDatabaseStore();
const abrirModal = ref(false);
const mostrarConfirmacion = ref(false);
const cursoAEliminar = ref(null);

const admin = userStore.userData.email == "admin@gmail.com";
databaseStore.getUrls();

const confirmarEliminacion = (cursoId) => {
  cursoAEliminar.value = cursoId;
  mostrarConfirmacion.value = true;
};

const eliminarCurso = () => {
  if (cursoAEliminar.value) {
    databaseStore.deleteUrl(cursoAEliminar.value);
    mostrarConfirmacion.value = false;
    cursoAEliminar.value = null;
  }
};
</script>

<template>
  <h1>Bienvenido a la plataforma de Cursos Vintage SS</h1>

  <button v-if="admin" @click="abrirModal = true">Agregar Curso</button>

  <!-- Modal agregar curso -->
  <div v-if="abrirModal" class="modal-overlay">
    <div class="modal-content">
      <h2>Agregar Curso</h2>
      <AgregarCurso @cerrar="abrirModal = false" />
    </div>
  </div>

  <!-- Modal de confirmación -->
  <div v-if="mostrarConfirmacion" class="modal-overlay">
    <div class="modal-content">
      <h3>¿Estás seguro de eliminar este curso?</h3>
      <div class="modal-buttons">
        <button class="btn-si" @click="eliminarCurso">Sí</button>
        <button class="btn-no" @click="mostrarConfirmacion = false">No</button>
      </div>
    </div>
  </div>

  <h2>Cursos</h2>
  <p v-if="databaseStore.loadingDoc">Loading...</p>

  <!-- Contenedor grid de tarjetas -->
  <div v-else class="card-grid">
    <div v-for="item of databaseStore.documents" :key="item.id" class="card">
      <p><strong>Código:</strong> {{ item.codigo }}</p>
      <p><strong>Nombre:</strong> {{ item.nombre }}</p>
      <p>
        <strong>Estado:</strong> {{ item.estado ? "Activo" : "Próximamente" }}
      </p>
      <p><strong>Duración:</strong> {{ item.duracion }}</p>
      <p><strong>Cupos:</strong> {{ item.cupos }}</p>
      <p>
        <strong>Inscritos:</strong>
        {{
          item.estado
            ? item.inscritos <= parseInt(item.cupos) / 2
              ? "Quedan cupos disponibles"
              : "Quedan pocos cupos"
            : "-"
        }}
      </p>
      <p><strong>Precio:</strong> {{ item.precio }}</p>

      <div class="botones">
        <button
          v-if="admin"
          class="btn-eliminar"
          @click="confirmarEliminacion(item.id)"
        >
          Eliminar
        </button>
        <button
          v-if="admin"
          class="btn-editar"
          @click="router.push(`/editar/${item.id}`)"
        >
          Editar
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: #fff;
  padding: 2rem 2.5rem;
  border-radius: 12px;
  width: 380px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
}

.modal-content h2, .modal-content h3 {
  margin-bottom: 1.25rem;
  font-weight: 700;
  color: #222;
}

.modal-buttons {
  display: flex;
  justify-content: space-around;
  margin-top: 1.5rem;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-top: 2rem;
}

.card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.11);
  padding: 1.5rem 1.2rem;
  transition: box-shadow 0.18s;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  display: flex;
  flex-direction: column;
}

.card:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.17);
}

@media (max-width: 600px) {
  .card-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .card {
    padding: 1rem 0.8rem;
  }
}

.botones {
  display: flex;
  gap: 12px;
  margin-top: 1rem;
}

button {
  cursor: pointer;
  padding: 0.5rem 1.25rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  transition: background-color 0.3s ease;
}

.btn-si {
  background-color: #d9534f;
  color: white;
}

.btn-si:hover {
  background-color: #c9302c;
}

.btn-no {
  background-color: #6c757d;
  color: white;
}

.btn-no:hover {
  background-color: #5a6268;
}

.btn-eliminar {
  background-color: #d9534f;
  color: white;
  border-radius: 4px;
  padding: 0.4rem 0.8rem;
  transition: background-color 0.3s ease;
}

.btn-eliminar:hover {
  background-color: #c9302c;
}

.btn-editar {
  background-color: #0275d8;
  color: white;
  border-radius: 4px;
  padding: 0.4rem 0.8rem;
  transition: background-color 0.3s ease;
}

.btn-editar:hover {
  background-color: #025aa5;
}
</style>
