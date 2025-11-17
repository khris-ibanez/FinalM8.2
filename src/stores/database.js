import {  db } from "@/fireBaseConfig";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore/lite";
import { defineStore } from "pinia";

import router from "@/router";

export const useDatabaseStore = defineStore("database", {
  state: () => ({
    documents: [],
    loadingDoc: false,
  }),
  actions: {
    async getUrls() {
      if (this.documents.length !== 0) return;
      this.loadingDoc = true;
      try {
        const q = query(collection(db, "Cursos"));
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach((doc) => {
          // crear el documento y hacemos push
          this.documents.push({
            id: doc.id,
            // nos traemos las propiedades y los valores
            ...doc.data(),
          });
        });
      } catch (error) {
        console.log(error);
      } finally {
        this.loadingDoc = false;
      }
    },
    async addUrl(nombre, descripcion="", duracion="", precio="9990") {
      try {
        
        const objetoDoc = {
          nombre, 
          descripcion,
          duracion,
          precio,
          codigo:`000${this.documents.length+1}`, 
          cupos: "10", 
          estado:true,
          img: "",
          inscritos: "0",
        };
       
        const docRef = await addDoc(collection(db, "Cursos"), objetoDoc);
        
        this.documents.push({ ...objetoDoc, id: docRef.id });
      } catch (error) {
        console.log(error);
      }
    },
    async leerUrl(id) {
      try {
        const docRef = doc(db, "Cursos", id);
        const docSnap = await getDoc(docRef);
        return docSnap.data().name;
      } catch (error) {
        console.log("leerUrl", error);
      }
    },
     async updateUrl(id, nombre, descripcion, duracion, precio) {
      try {
        const docRef = doc(db, "Cursos", id);
        await updateDoc(docRef, { nombre, descripcion, duracion, precio });
        this.documents = this.documents.map((item) =>
          item.id === id ? { ...item, nombre, descripcion, duracion, precio } : item
        );
        router.push({ name: "home" });
      } catch (error) {
        console.log("updateUrl error:", error);
      }
    },
    async deleteUrl(id) {
      try {
        const docRef = doc(db, "Cursos", id);
        await deleteDoc(docRef);
        //solucion para que elimine en tiempo real
        this.documents = this.documents.filter((item) => item.id !== id);
      } catch (error) {
        console.log(error);
      }
    },
  },
});
