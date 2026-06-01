import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VehiculosService } from '../../../services/vehiculos';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonItem, IonLabel, IonInput, IonButton,
  IonButtons, IonBackButton, IonToast, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { carOutline, saveOutline } from 'ionicons/icons';

@Component({
  selector: 'app-form-vehiculo',
  templateUrl: './form-vehiculo.page.html',
  styleUrls: ['./form-vehiculo.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonItem, IonLabel, IonInput, IonButton,
    IonButtons, IonBackButton, IonToast, IonIcon
  ]
})
export class FormVehiculoPage implements OnInit {
  clienteId = '';
  vehiculoId: string | null = null;
  placa = '';
  modelo = '';
  anio = '';
  guardando = false;
  mostrarToast = false;
  mensajeToast = '';

  constructor(
    private vehiculosService: VehiculosService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    addIcons({ carOutline, saveOutline });
  }

  async ngOnInit() {
    this.clienteId = this.route.snapshot.paramMap.get('clienteId') || '';
    this.vehiculoId = this.route.snapshot.paramMap.get('vehiculoId');
    if (this.vehiculoId) {
      const vehiculos = await this.vehiculosService.obtenerPorCliente(this.clienteId);
      const v = vehiculos.find(v => v.id === this.vehiculoId);
      if (v) {
        this.placa = v.placa;
        this.modelo = v.modelo;
        this.anio = v.anio;
      }
    }
  }

  async guardar() {
    if (!this.placa || !this.modelo || !this.anio) {
      this.mensajeToast = 'Por favor completa todos los campos.';
      this.mostrarToast = true;
      return;
    }
    this.guardando = true;
    try {
      const datos = { placa: this.placa.toUpperCase(), modelo: this.modelo, anio: this.anio };
      if (this.vehiculoId) {
        await this.vehiculosService.actualizar(this.clienteId, this.vehiculoId, datos);
      } else {
        await this.vehiculosService.crear(this.clienteId, datos);
      }
      this.router.navigate(['/vehiculos', this.clienteId]);
    } catch (e) {
      this.mensajeToast = 'Error al guardar.';
      this.mostrarToast = true;
    } finally {
      this.guardando = false;
    }
  }
}
