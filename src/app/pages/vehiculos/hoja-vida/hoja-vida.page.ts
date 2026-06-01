import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Firestore, collection, getDocs, query, orderBy } from '@angular/fire/firestore';
import { VehiculosService } from '../../../services/vehiculos';
import { ClientesService } from '../../../services/clientes';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonList, IonItem, IonLabel, IonIcon, IonButton,
  IonFab, IonFabButton, IonButtons, IonBackButton,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonBadge, IonAlert
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { addOutline, constructOutline, calendarOutline, cashOutline, arrowForwardOutline, trashOutline, createOutline } from 'ionicons/icons';

@Component({
  selector: 'app-hoja-vida',
  templateUrl: './hoja-vida.page.html',
  styleUrls: ['./hoja-vida.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonList, IonItem, IonLabel, IonIcon, IonButton,
    IonFab, IonFabButton, IonButtons, IonBackButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonBadge, IonAlert
  ]
})
export class HojaVidaPage implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private firestore = inject(Firestore);
  private vehiculosService = inject(VehiculosService);
  private clientesService = inject(ClientesService);

  vehiculoId = '';
  clienteId = '';
  vehiculo: any = null;
  clienteNombre = '';
  ordenes: any[] = [];
  alertaEliminarVehiculo = false;

  botonesAlertaVehiculo = [
    { text: 'Cancelar', role: 'cancel', handler: () => { this.alertaEliminarVehiculo = false; } },
    { text: 'Eliminar', role: 'destructive', handler: () => { this.eliminarVehiculo(); } }
  ];

  constructor() {
    addIcons({ addOutline, constructOutline, calendarOutline, cashOutline, arrowForwardOutline, trashOutline, createOutline });
  }

  async ngOnInit() {
    this.vehiculoId = this.route.snapshot.paramMap.get('vehiculoId') || '';
    this.clienteId = this.route.snapshot.queryParamMap.get('clienteId') || '';
    await this.resolverClienteId();
    await this.cargarDatos();
  }

  async ionViewWillEnter() {
    this.vehiculoId = this.route.snapshot.paramMap.get('vehiculoId') || '';
    this.clienteId = this.route.snapshot.queryParamMap.get('clienteId') || '';
    await this.resolverClienteId();
    await this.cargarDatos();
  }

  async resolverClienteId() {
    if (this.clienteId) return;
    const clientes = await this.clientesService.obtenerTodos();
    for (const cliente of clientes) {
      const vehiculos = await this.vehiculosService.obtenerPorCliente(cliente.id);
      const encontrado = vehiculos.find((v: any) => v.id === this.vehiculoId);
      if (encontrado) {
        this.clienteId = cliente.id;
        break;
      }
    }
  }

  async cargarDatos() {
    if (!this.clienteId || !this.vehiculoId) return;

    const clientes = await this.clientesService.obtenerTodos();
    const cliente = clientes.find(c => c.id === this.clienteId);
    this.clienteNombre = cliente?.nombre || '';

    const vehiculos = await this.vehiculosService.obtenerPorCliente(this.clienteId);
    this.vehiculo = vehiculos.find((v: any) => v.id === this.vehiculoId);

    const ref = collection(this.firestore, `clientes/${this.clienteId}/vehiculos/${this.vehiculoId}/ordenes`);
    const q = query(ref, orderBy('fecha', 'desc'));
    const snap = await getDocs(q);
    this.ordenes = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  editarVehiculo() {
    this.router.navigate(['/vehiculos', this.clienteId, 'editar', this.vehiculoId]);
  }

  async eliminarVehiculo() {
    await this.vehiculosService.eliminar(this.clienteId, this.vehiculoId);
    this.router.navigate(['/vehiculos', this.clienteId]);
  }

  nuevaOrden() {
    this.router.navigate(['/orden', this.clienteId, this.vehiculoId, 'nueva']);
  }

  verOrden(ordenId: string) {
    this.router.navigate(['/orden', this.clienteId, this.vehiculoId, ordenId]);
  }
}