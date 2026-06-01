import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonSearchbar, IonList, IonItem, IonLabel,
  IonIcon, IonButton, IonBadge
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  peopleOutline, carOutline, searchOutline,
  logOutOutline, notificationsOutline
} from 'ionicons/icons';
import { ClientesService } from '../../services/clientes';
import { VehiculosService } from '../../services/vehiculos';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonSearchbar, IonList, IonItem, IonLabel,
    IonIcon, IonButton, IonBadge
  ]
})
export class HomePage {
  busqueda = '';
  resultados: any[] = [];
  buscando = false;

  constructor(
    private authService: AuthService,
    private clientesService: ClientesService,
    private vehiculosService: VehiculosService,
    private router: Router
  ) {
    addIcons({ peopleOutline, carOutline, searchOutline, logOutOutline, notificationsOutline });
  }

  async buscar(evento: any) {
    const texto = evento.detail.value?.trim().toLowerCase();
    if (!texto || texto.length < 2) {
      this.resultados = [];
      return;
    }
    this.buscando = true;
    try {
      const clientes = await this.clientesService.buscarPorNombre(texto);
      const vehiculos = await this.vehiculosService.buscarPorPlaca(texto);
      this.resultados = [
        ...clientes.map(c => ({ ...c, tipo: 'cliente' })),
        ...vehiculos.map(v => ({ ...v, tipo: 'vehiculo' }))
      ];
    } finally {
      this.buscando = false;
    }
  }

  irAClientes() {
    this.router.navigate(['/clientes']);
  }

  irAVehiculos() {
    this.router.navigate(['/buscar-vehiculos']);
  }

  irANotificaciones() {
    this.router.navigate(['/notificaciones']);
  }

  verCliente(id: string) {
    this.router.navigate(['/clientes/editar', id]);
  }

  verVehiculo(clienteId: string, vehiculoId: string) {
    this.router.navigate(['/hoja-vida', vehiculoId], { queryParams: { clienteId } });
  }

  async cerrarSesion() {
    await this.authService.logout();
  }
}