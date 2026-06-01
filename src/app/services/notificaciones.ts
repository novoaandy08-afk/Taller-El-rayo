import { Injectable } from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';

@Injectable({ providedIn: 'root' })
export class NotificacionesService {

  async solicitarPermisos(): Promise<boolean> {
    const result = await LocalNotifications.requestPermissions();
    return result.display === 'granted';
  }

  async programarRecordatorio(titulo: string, mensaje: string, fecha: Date): Promise<void> {
    const permiso = await this.solicitarPermisos();
    if (!permiso) return;

    await LocalNotifications.schedule({
      notifications: [
        {
          title: titulo,
          body: mensaje,
          id: Math.floor(Math.random() * 10000),
          schedule: { at: fecha },
          sound: undefined,
          attachments: undefined,
          actionTypeId: '',
          extra: null
        }
      ]
    });
  }

  async notificarAhora(titulo: string, mensaje: string): Promise<void> {
    const permiso = await this.solicitarPermisos();
    if (!permiso) return;

    const fecha = new Date();
    fecha.setSeconds(fecha.getSeconds() + 2);

    await LocalNotifications.schedule({
      notifications: [
        {
          title: titulo,
          body: mensaje,
          id: Math.floor(Math.random() * 10000),
          schedule: { at: fecha },
          sound: undefined,
          attachments: undefined,
          actionTypeId: '',
          extra: null
        }
      ]
    });
  }

  async cancelarTodas(): Promise<void> {
    const pendientes = await LocalNotifications.getPending();
    if (pendientes.notifications.length > 0) {
      await LocalNotifications.cancel(pendientes);
    }
  }
}