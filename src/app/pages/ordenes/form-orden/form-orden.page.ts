import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Firestore, collection, addDoc, Timestamp } from '@angular/fire/firestore';
import { FotosService } from '../../../services/fotos';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonItem, IonLabel, IonInput, IonButton,
  IonButtons, IonBackButton, IonToast, IonIcon,
  IonTextarea
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { saveOutline, constructOutline, addOutline, trashOutline, cameraOutline, imagesOutline } from 'ionicons/icons';

@Component({
  selector: 'app-form-orden',
  templateUrl: './form-orden.page.html',
  styleUrls: ['./form-orden.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonItem, IonLabel, IonInput, IonButton,
    IonButtons, IonBackButton, IonToast, IonIcon,
    IonTextarea
  ]
})
export class FormOrdenPage implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private firestore = inject(Firestore);
  private fotosService = inject(FotosService);

  clienteId = '';
  vehiculoId = '';
  guardando = false;
  mostrarToast = false;
  mensajeToast = '';

  servicios: any[] = [
    { descripcion: '', costo: 0, repuestos: [], fotos: [] }
  ];

  constructor() {
    addIcons({ saveOutline, constructOutline, addOutline, trashOutline, cameraOutline, imagesOutline });
  }

  ngOnInit() {
    this.clienteId = this.route.snapshot.paramMap.get('clienteId') || '';
    this.vehiculoId = this.route.snapshot.paramMap.get('vehiculoId') || '';
  }

  agregarServicio() {
    this.servicios.push({ descripcion: '', costo: 0, repuestos: [], fotos: [] });
  }

  eliminarServicio(index: number) {
    if (this.servicios.length > 1) this.servicios.splice(index, 1);
  }

  agregarRepuesto(servicioIndex: number) {
    this.servicios[servicioIndex].repuestos.push({ nombre: '', costo: 0, precioVenta: 0 });
  }

  eliminarRepuesto(servicioIndex: number, repuestoIndex: number) {
    this.servicios[servicioIndex].repuestos.splice(repuestoIndex, 1);
  }

  async tomarFoto(servicioIndex: number) {
    const foto = await this.fotosService.tomarFoto();
    if (foto) this.servicios[servicioIndex].fotos.push(foto);
  }

  eliminarFoto(servicioIndex: number, fotoIndex: number) {
    this.servicios[servicioIndex].fotos.splice(fotoIndex, 1);
  }

  calcularTotal(): number {
    return this.servicios.reduce((total, s) => {
      const costoServicio = Number(s.costo) || 0;
      const costoRepuestos = s.repuestos.reduce((t: number, r: any) => t + (Number(r.precioVenta) || 0), 0);
      return total + costoServicio + costoRepuestos;
    }, 0);
  }

  async guardar() {
    const invalido = this.servicios.some(s => !s.descripcion);
    if (invalido) {
      this.mensajeToast = 'Completa la descripción de todos los servicios.';
      this.mostrarToast = true;
      return;
    }
    this.guardando = true;
    try {
      const ordenRef = collection(this.firestore, `clientes/${this.clienteId}/vehiculos/${this.vehiculoId}/ordenes`);
      const ordenDoc = await addDoc(ordenRef, {
        fecha: Timestamp.now(),
        total: this.calcularTotal(),
        totalServicios: this.servicios.length
      });

      for (const servicio of this.servicios) {
        const servicioRef = collection(this.firestore, `clientes/${this.clienteId}/vehiculos/${this.vehiculoId}/ordenes/${ordenDoc.id}/servicios`);
        const servicioDoc = await addDoc(servicioRef, {
          descripcion: servicio.descripcion,
          costo: Number(servicio.costo) || 0,
          fotos: servicio.fotos || []
        });

        for (const repuesto of servicio.repuestos) {
          const repuestoRef = collection(this.firestore, `clientes/${this.clienteId}/vehiculos/${this.vehiculoId}/ordenes/${ordenDoc.id}/servicios/${servicioDoc.id}/repuestos`);
          await addDoc(repuestoRef, {
            nombre: repuesto.nombre,
            costo: Number(repuesto.costo) || 0,
            precioVenta: Number(repuesto.precioVenta) || 0
          });
        }
      }

      this.router.navigate(['/hoja-vida', this.vehiculoId], {
        queryParams: { clienteId: this.clienteId }
      });
    } catch (e) {
      console.error(e);
      this.mensajeToast = 'Error al guardar la orden.';
      this.mostrarToast = true;
    } finally {
      this.guardando = false;
    }
  }
}