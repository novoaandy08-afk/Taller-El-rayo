import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VehiculosService } from '../../../services/vehiculos';
import { ClientesService } from '../../../services/clientes';
import { AuthService } from '../../../services/auth';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonList, IonItem, IonLabel, IonIcon, IonButton,
  IonFab, IonFabButton, IonButtons, IonBackButton,
  IonAlert
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  addOutline, carOutline, createOutline,
  trashOutline, clipboardOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-lista-vehiculos',
  templateUrl: './lista-vehiculos.page.html',
  styleUrls: ['./lista-vehiculos.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonList, IonItem, IonLabel, IonIcon, IonButton,
    IonFab, IonFabButton, IonButtons, IonBackButton,
    IonAlert
  ]
})
export class ListaVehiculosPage implements OnInit {
  clienteId = '';
  clienteNombre = '';
  vehiculos: any[] = [];
  alertaEliminar = false;
  vehiculoAEliminar: any = null;

  botonesAlerta = [
    { text: 'Cancelar', role: 'cancel', handler: () => { this.alertaEliminar = false; } },
    { text: 'Eliminar', role: 'destructive', handler: () => { this.eliminarVehiculo(); } }
  ];

  constructor(
    private vehiculosService: VehiculosService,
    private clientesService: ClientesService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    addIcons({ addOutline, carOutline, createOutline, trashOutline, clipboardOutline });
  }

  async ngOnInit() {
    this.clienteId = this.route.snapshot.paramMap.get('clienteId') || '';
    await this.cargarDatos();
  }

  async ionViewWillEnter() {
    await this.cargarDatos();
  }

  async cargarDatos() {
    const clientes = await this.clientesService.obtenerTodos();
    const cliente = clientes.find(c => c.id === this.clienteId);
    this.clienteNombre = cliente?.nombre || 'Cliente';
    this.vehiculos = await this.vehiculosService.obtenerPorCliente(this.clienteId);
  }

  nuevoVehiculo() {
    this.router.navigate(['/vehiculos', this.clienteId, 'nuevo']);
  }

  verHojaVida(vehiculoId: string) {
    this.router.navigate(['/hoja-vida', vehiculoId], {
      queryParams: { clienteId: this.clienteId }
    });
  }

  editarVehiculo(vehiculoId: string) {
    this.router.navigate(['/vehiculos', this.clienteId, 'editar', vehiculoId]);
  }

  confirmarEliminar(vehiculo: any) {
    this.vehiculoAEliminar = vehiculo;
    this.alertaEliminar = true;
  }

  async eliminarVehiculo() {
    if (this.vehiculoAEliminar) {
      await this.vehiculosService.eliminar(this.clienteId, this.vehiculoAEliminar.id);
      await this.cargarDatos();
      this.vehiculoAEliminar = null;
    }
    this.alertaEliminar = false;
  }

  get esAdmin() {
    return this.authService.esAdmin();
  }
}
