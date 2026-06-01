import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientesService } from '../../../services/clientes';
import { VehiculosService } from '../../../services/vehiculos';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonItem, IonLabel, IonInput, IonButton,
  IonButtons, IonBackButton, IonToast, IonIcon,
  IonToggle
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { saveOutline, personOutline, callOutline, carOutline, addOutline } from 'ionicons/icons';

@Component({
  selector: 'app-form-cliente',
  templateUrl: './form-cliente.page.html',
  styleUrls: ['./form-cliente.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonItem, IonLabel, IonInput, IonButton,
    IonButtons, IonBackButton, IonToast, IonIcon,
    IonToggle
  ]
})
export class FormClientePage implements OnInit {
  clienteId: string | null = null;
  nombre = '';
  telefono = '';
  agregarVehiculo = false;
  placa = '';
  modelo = '';
  anio = '';
  guardando = false;
  mostrarToast = false;
  mensajeToast = '';

  constructor(
    private clientesService: ClientesService,
    private vehiculosService: VehiculosService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    addIcons({ saveOutline, personOutline, callOutline, carOutline, addOutline });
  }

  async ngOnInit() {
    this.clienteId = this.route.snapshot.paramMap.get('id');
    if (this.clienteId) {
      const clientes = await this.clientesService.obtenerTodos();
      const cliente = clientes.find(c => c.id === this.clienteId);
      if (cliente) {
        this.nombre = cliente.nombre;
        this.telefono = cliente.telefono;
      }
    }
  }

  async guardar() {
    if (!this.nombre || !this.telefono) {
      this.mensajeToast = 'Por favor completa nombre y teléfono.';
      this.mostrarToast = true;
      return;
    }
    if (this.agregarVehiculo && (!this.placa || !this.modelo || !this.anio)) {
      this.mensajeToast = 'Por favor completa todos los datos del vehículo.';
      this.mostrarToast = true;
      return;
    }
    this.guardando = true;
    try {
      const datos = { nombre: this.nombre, telefono: this.telefono };
      let idCliente = this.clienteId;
      if (this.clienteId) {
        await this.clientesService.actualizar(this.clienteId, datos);
      } else {
        idCliente = await this.clientesService.crear(datos);
      }
      if (this.agregarVehiculo && idCliente) {
        await this.vehiculosService.crear(idCliente, {
          placa: this.placa.toUpperCase(),
          modelo: this.modelo,
          anio: this.anio
        });
      }
      this.router.navigate(['/clientes']);
    } catch (e) {
      this.mensajeToast = 'Error al guardar. Intenta de nuevo.';
      this.mostrarToast = true;
    } finally {
      this.guardando = false;
    }
  }
}