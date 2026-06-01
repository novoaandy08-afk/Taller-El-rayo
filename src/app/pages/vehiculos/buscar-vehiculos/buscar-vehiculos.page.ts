import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { VehiculosService } from '../../../services/vehiculos';
import { ClientesService } from '../../../services/clientes';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonSearchbar, IonList, IonItem, IonLabel,
  IonIcon, IonButtons, IonBackButton,
  IonFab, IonFabButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { carOutline, searchOutline, addOutline } from 'ionicons/icons';

@Component({
  selector: 'app-buscar-vehiculos',
  templateUrl: './buscar-vehiculos.page.html',
  styleUrls: ['./buscar-vehiculos.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonSearchbar, IonList, IonItem, IonLabel,
    IonIcon, IonButtons, IonBackButton
  ]
})
export class BuscarVehiculosPage {
  busqueda = '';
  todosLosVehiculos: any[] = [];
  resultados: any[] = [];
  buscando = false;

  constructor(
    private vehiculosService: VehiculosService,
    private clientesService: ClientesService,
    private router: Router
  ) {
    addIcons({ carOutline, searchOutline, addOutline });
  }

  async ionViewWillEnter() {
    await this.cargarTodos();
  }

  async cargarTodos() {
    const clientes = await this.clientesService.obtenerTodos();
    const todos: any[] = [];
    for (const cliente of clientes) {
      const vehiculos = await this.vehiculosService.obtenerPorCliente(cliente.id);
      vehiculos.forEach(v => todos.push({ ...v, clienteNombre: cliente.nombre }));
    }
    this.todosLosVehiculos = todos;
    this.resultados = [...todos];
  }

  buscar(evento: any) {
    const texto = evento.detail.value?.trim().toLowerCase();
    if (!texto) {
      this.resultados = [...this.todosLosVehiculos];
      return;
    }
    this.resultados = this.todosLosVehiculos.filter(v =>
      v.placa?.toLowerCase().includes(texto)
    );
  }

  verHojaVida(vehiculo: any) {
    this.router.navigate(['/hoja-vida', vehiculo.id], {
      queryParams: { clienteId: vehiculo.clienteId }
    });
  }

}