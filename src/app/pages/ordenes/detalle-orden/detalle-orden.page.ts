import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Firestore, collection, getDocs, doc, getDoc, deleteDoc } from '@angular/fire/firestore';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonList, IonItem, IonLabel, IonIcon, IonButton,
  IonButtons, IonBackButton, IonCard, IonCardHeader,
  IonCardTitle, IonCardContent, IonBadge, IonAlert
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { constructOutline, calendarOutline, cashOutline, cubeOutline, receiptOutline, createOutline, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-detalle-orden',
  templateUrl: './detalle-orden.page.html',
  styleUrls: ['./detalle-orden.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonList, IonItem, IonLabel, IonIcon, IonButton,
    IonButtons, IonBackButton, IonCard, IonCardHeader,
    IonCardTitle, IonCardContent, IonBadge, IonAlert
  ]
})
export class DetalleOrdenPage implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private firestore = inject(Firestore);

  clienteId = '';
  vehiculoId = '';
  ordenId = '';
  orden: any = null;
  servicios: any[] = [];
  alertaEliminar = false;

  botonesAlerta = [
    { text: 'Cancelar', role: 'cancel', handler: () => { this.alertaEliminar = false; } },
    { text: 'Eliminar', role: 'destructive', handler: () => { this.eliminarOrden(); } }
  ];

  constructor() {
    addIcons({ constructOutline, calendarOutline, cashOutline, cubeOutline, receiptOutline, createOutline, trashOutline });
  }

  async ngOnInit() {
    this.clienteId = this.route.snapshot.paramMap.get('clienteId') || '';
    this.vehiculoId = this.route.snapshot.paramMap.get('vehiculoId') || '';
    this.ordenId = this.route.snapshot.paramMap.get('ordenId') || '';
    await this.cargarDatos();
  }

  async cargarDatos() {
    const ordenRef = doc(this.firestore, `clientes/${this.clienteId}/vehiculos/${this.vehiculoId}/ordenes/${this.ordenId}`);
    const ordenSnap = await getDoc(ordenRef);
    if (ordenSnap.exists()) {
      this.orden = { id: ordenSnap.id, ...ordenSnap.data() };
    }

    const serviciosRef = collection(this.firestore, `clientes/${this.clienteId}/vehiculos/${this.vehiculoId}/ordenes/${this.ordenId}/servicios`);
    const serviciosSnap = await getDocs(serviciosRef);

    this.servicios = await Promise.all(serviciosSnap.docs.map(async s => {
      const repuestosRef = collection(this.firestore, `clientes/${this.clienteId}/vehiculos/${this.vehiculoId}/ordenes/${this.ordenId}/servicios/${s.id}/repuestos`);
      const repuestosSnap = await getDocs(repuestosRef);
      const repuestos = repuestosSnap.docs.map(r => ({ id: r.id, ...r.data() }));
      return { id: s.id, ...s.data(), repuestos };
    }));
  }

  editarOrden() {
    this.router.navigate(['/orden', this.clienteId, this.vehiculoId, this.ordenId, 'editar']);
  }

  async eliminarOrden() {
    const ordenRef = doc(this.firestore, `clientes/${this.clienteId}/vehiculos/${this.vehiculoId}/ordenes/${this.ordenId}`);
    await deleteDoc(ordenRef);
    this.router.navigate(['/hoja-vida', this.vehiculoId], {
      queryParams: { clienteId: this.clienteId }
    });
  }

  calcularTotalServicio(servicio: any): number {
    const costoServicio = Number(servicio.costo) || 0;
    const costoRepuestos = servicio.repuestos?.reduce((t: number, r: any) => t + (Number(r.precioVenta) || 0), 0) || 0;
    return costoServicio + costoRepuestos;
  }
}