import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientesService } from '../../../services/clientes';
import { AuthService } from '../../../services/auth';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonSearchbar, IonList, IonItem, IonLabel,
  IonIcon, IonButton, IonFab, IonFabButton,
  IonAlert, IonButtons, IonBackButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  addOutline, personOutline, callOutline,
  trashOutline, createOutline, carOutline, arrowBackOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-lista-clientes',
  templateUrl: './lista-clientes.page.html',
  styleUrls: ['./lista-clientes.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonSearchbar, IonList, IonItem, IonLabel,
    IonIcon, IonButton, IonFab, IonFabButton,
    IonAlert, IonButtons, IonBackButton
  ]
})
export class ListaClientesPage implements OnInit {
  clientes: any[] = [];
  clientesFiltrados: any[] = [];
  busqueda = '';
  alertaEliminar = false;
  clienteAEliminar: any = null;

  botonesAlerta = [
    { text: 'Cancelar', role: 'cancel', handler: () => { this.alertaEliminar = false; } },
    { text: 'Eliminar', role: 'destructive', handler: () => { this.eliminarCliente(); } }
  ];

  constructor(
    private clientesService: ClientesService,
    private authService: AuthService,
    private router: Router
  ) {
    addIcons({ addOutline, personOutline, callOutline, trashOutline, createOutline, carOutline, arrowBackOutline });
  }

  async ngOnInit() {
    await this.cargarClientes();
  }

  async ionViewWillEnter() {
    await this.cargarClientes();
  }

  async cargarClientes() {
    this.clientes = await this.clientesService.obtenerTodos();
    this.clientesFiltrados = [...this.clientes];
  }

  filtrar(evento: any) {
    const texto = evento.detail.value?.toLowerCase() || '';
    this.clientesFiltrados = this.clientes.filter(c =>
      c.nombre?.toLowerCase().includes(texto)
    );
  }

  nuevoCliente() {
    this.router.navigate(['/clientes/nuevo']);
  }

  editarCliente(id: string) {
    this.router.navigate(['/clientes/editar', id]);
  }

  verVehiculos(clienteId: string) {
    this.router.navigate(['/vehiculos', clienteId]);
  }

  confirmarEliminar(cliente: any) {
    this.clienteAEliminar = cliente;
    this.alertaEliminar = true;
  }

  async eliminarCliente() {
    if (this.clienteAEliminar) {
      await this.clientesService.eliminar(this.clienteAEliminar.id);
      await this.cargarClientes();
      this.clienteAEliminar = null;
    }
    this.alertaEliminar = false;
  }

  get esAdmin() {
    return this.authService.esAdmin();
  }
}