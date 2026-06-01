import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificacionesService } from '../../services/notificaciones';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonItem, IonLabel, IonInput, IonButton,
  IonButtons, IonBackButton, IonToast, IonIcon,
  IonCard, IonCardContent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { notificationsOutline, alarmOutline, checkmarkCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-notificaciones',
  templateUrl: './notificaciones.page.html',
  styleUrls: ['./notificaciones.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonItem, IonLabel, IonInput, IonButton,
    IonButtons, IonBackButton, IonToast, IonIcon,
    IonCard, IonCardContent
  ]
})
export class NotificacionesPage {
  titulo = '';
  mensaje = '';
  fecha = '';
  hora = '';
  mostrarToast = false;
  mensajeToast = '';

  constructor(private notificacionesService: NotificacionesService) {
    addIcons({ notificationsOutline, alarmOutline, checkmarkCircleOutline });
  }

  async programar() {
    if (!this.titulo || !this.mensaje || !this.fecha || !this.hora) {
      this.mensajeToast = 'Por favor completa todos los campos.';
      this.mostrarToast = true;
      return;
    }
    const fechaHora = new Date(`${this.fecha}T${this.hora}`);
    await this.notificacionesService.programarRecordatorio(this.titulo, this.mensaje, fechaHora);
    this.mensajeToast = '¡Recordatorio programado!';
    this.mostrarToast = true;
    this.titulo = '';
    this.mensaje = '';
    this.fecha = '';
    this.hora = '';
  }

  async probar() {
    await this.notificacionesService.notificarAhora('🔧 El Rayo', 'Esta es una notificación de prueba');
    this.mensajeToast = 'Notificación enviada en 2 segundos';
    this.mostrarToast = true;
  }
}