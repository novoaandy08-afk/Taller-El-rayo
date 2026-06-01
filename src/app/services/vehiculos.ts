import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, updateDoc, deleteDoc, doc, getDocs } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class VehiculosService {

  private firestore = inject(Firestore);

  async buscarPorPlaca(texto: string): Promise<any[]> {
    const clientesRef = collection(this.firestore, 'clientes');
    const clientesSnap = await getDocs(clientesRef);
    const resultados: any[] = [];
    for (const clienteDoc of clientesSnap.docs) {
      const vehiculosRef = collection(this.firestore, `clientes/${clienteDoc.id}/vehiculos`);
      const vehiculosSnap = await getDocs(vehiculosRef);
      vehiculosSnap.docs
        .filter(v => v.data()['placa']?.toLowerCase().includes(texto))
        .forEach(v => resultados.push({
          id: v.id,
          clienteId: clienteDoc.id,
          ...v.data()
        }));
    }
    return resultados;
  }

  async obtenerPorCliente(clienteId: string): Promise<any[]> {
    const ref = collection(this.firestore, `clientes/${clienteId}/vehiculos`);
    const snap = await getDocs(ref);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async crear(clienteId: string, vehiculo: any): Promise<string> {
    const ref = collection(this.firestore, `clientes/${clienteId}/vehiculos`);
    const d = await addDoc(ref, { ...vehiculo, clienteId });
    return d.id;
  }

  async actualizar(clienteId: string, vehiculoId: string, vehiculo: any): Promise<void> {
    const ref = doc(this.firestore, `clientes/${clienteId}/vehiculos/${vehiculoId}`);
    await updateDoc(ref, vehiculo);
  }

  async eliminar(clienteId: string, vehiculoId: string): Promise<void> {
    const ref = doc(this.firestore, `clientes/${clienteId}/vehiculos/${vehiculoId}`);
    await deleteDoc(ref);
  }
}