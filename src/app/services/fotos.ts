import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({ providedIn: 'root' })
export class FotosService {

  async tomarFoto(): Promise<string | null> {
    try {
      const foto = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt
      });
      return foto.dataUrl || null;
    } catch (e) {
      return null;
    }
  }

  async seleccionarFotos(): Promise<string[]> {
    try {
      const resultado = await Camera.pickImages({
        quality: 80,
        limit: 5
      });
      const fotos: string[] = [];
      for (const foto of resultado.photos) {
        if (foto.webPath) fotos.push(foto.webPath);
      }
      return fotos;
    } catch (e) {
      return [];
    }
  }
}