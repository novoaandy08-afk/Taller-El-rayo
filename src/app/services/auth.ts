import { Injectable, inject } from '@angular/core';
import { Auth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private auth = inject(Auth);
  private firestore = inject(Firestore);
  private router = inject(Router);

  private usuarioActual = new BehaviorSubject<any>(null);
  usuario$ = this.usuarioActual.asObservable();

  constructor() {
    onAuthStateChanged(this.auth, async (user) => {
      if (user) {
        const rol = await this.obtenerRol(user.uid);
        this.usuarioActual.next({ ...user, rol });
      } else {
        this.usuarioActual.next(null);
      }
    });
  }

  async login(email: string, password: string) {
    const cred = await signInWithEmailAndPassword(this.auth, email, password);
    const rol = await this.obtenerRol(cred.user.uid);
    this.usuarioActual.next({ ...cred.user, rol });
    return rol;
  }

  async logout() {
    await signOut(this.auth);
    this.usuarioActual.next(null);
    this.router.navigate(['/login']);
  }

  async obtenerRol(uid: string): Promise<string> {
    const ref = doc(this.firestore, `usuarios/${uid}`);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data()['rol'] : 'usuario';
  }

  getRolActual(): string {
    return this.usuarioActual.value?.rol || 'usuario';
  }

  esAdmin(): boolean {
    return this.getRolActual() === 'admin';
  }
}