import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, updateDoc, deleteDoc, doc, getDocs, query, orderBy, collectionGroup } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class ClientesService {

  private firestore = inject(Firestore);

  async buscarPorNombre(texto: string): Promise<any[]> {
    const ref = collection(this.firestore, 'clientes');
    const snap = await getDocs(ref);
    return snap.docs
      .map(d => ({ id: d.id, ...d.data() }))
      .filter((c: any) => c.nombre?.toLowerCase().includes(texto));
  }

  async obtenerTodos(): Promise<any[]> {
    const ref = collection(this.firestore, 'clientes');
    const q = query(ref, orderBy('nombre'));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async crear(cliente: any): Promise<string> {
    const ref = collection(this.firestore, 'clientes');
    const d = await addDoc(ref, cliente);
    return d.id;
  }

  async actualizar(id: string, cliente: any): Promise<void> {
    const ref = doc(this.firestore, `clientes/${id}`);
    await updateDoc(ref, cliente);
  }

  async eliminar(id: string): Promise<void> {
    // Eliminar todos los vehículos y sus subcolecciones
    const vehiculosRef = collection(this.firestore, `clientes/${id}/vehiculos`);
    const vehiculosSnap = await getDocs(vehiculosRef);

    for (const vehiculoDoc of vehiculosSnap.docs) {
      // Eliminar órdenes y sus subcolecciones
      const ordenesRef = collection(this.firestore, `clientes/${id}/vehiculos/${vehiculoDoc.id}/ordenes`);
      const ordenesSnap = await getDocs(ordenesRef);

      for (const ordenDoc of ordenesSnap.docs) {
        // Eliminar servicios y sus repuestos
        const serviciosRef = collection(this.firestore, `clientes/${id}/vehiculos/${vehiculoDoc.id}/ordenes/${ordenDoc.id}/servicios`);
        const serviciosSnap = await getDocs(serviciosRef);

        for (const servicioDoc of serviciosSnap.docs) {
          // Eliminar repuestos
          const repuestosRef = collection(this.firestore, `clientes/${id}/vehiculos/${vehiculoDoc.id}/ordenes/${ordenDoc.id}/servicios/${servicioDoc.id}/repuestos`);
          const repuestosSnap = await getDocs(repuestosRef);
          for (const repuestoDoc of repuestosSnap.docs) {
            await deleteDoc(repuestoDoc.ref);
          }
          await deleteDoc(servicioDoc.ref);
        }
        await deleteDoc(ordenDoc.ref);
      }
      await deleteDoc(vehiculoDoc.ref);
    }

    // Finalmente eliminar el cliente
    const ref = doc(this.firestore, `clientes/${id}`);
    await deleteDoc(ref);
  }
}