import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth';
import {
  IonContent, IonItem, IonLabel, IonInput,
  IonButton, IonSpinner, IonText, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { carSport, lockClosed, mailOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonItem, IonLabel, IonInput,
    IonButton, IonSpinner, IonText, IonIcon
  ]
})
export class LoginPage {
  email = '';
  password = '';
  cargando = false;
  error = '';

  constructor(private authService: AuthService, private router: Router) {
    addIcons({ carSport, lockClosed, mailOutline });
  }

  async ingresar() {
    if (!this.email || !this.password) {
      this.error = 'Por favor completa todos los campos.';
      return;
    }
    this.cargando = true;
    this.error = '';
    try {
      await this.authService.login(this.email, this.password);
      this.router.navigate(['/home']);
    } catch (e: any) {
      this.error = 'Correo o contraseña incorrectos.';
    } finally {
      this.cargando = false;
    }
  }
}