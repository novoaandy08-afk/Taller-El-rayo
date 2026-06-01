import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage)
  },
  {
    path: 'clientes',
    loadComponent: () => import('./pages/clientes/lista-clientes/lista-clientes.page').then(m => m.ListaClientesPage)
  },
  {
    path: 'clientes/nuevo',
    loadComponent: () => import('./pages/clientes/form-cliente/form-cliente.page').then(m => m.FormClientePage)
  },
  {
    path: 'clientes/editar/:id',
    loadComponent: () => import('./pages/clientes/form-cliente/form-cliente.page').then(m => m.FormClientePage)
  },
  {
    path: 'vehiculos/:clienteId',
    loadComponent: () => import('./pages/vehiculos/lista-vehiculos/lista-vehiculos.page').then(m => m.ListaVehiculosPage)
  },
  {
    path: 'vehiculos/:clienteId/nuevo',
    loadComponent: () => import('./pages/vehiculos/form-vehiculo/form-vehiculo.page').then(m => m.FormVehiculoPage)
  },
  {
    path: 'vehiculos/:clienteId/editar/:vehiculoId',
    loadComponent: () => import('./pages/vehiculos/form-vehiculo/form-vehiculo.page').then(m => m.FormVehiculoPage)
  },
  {
    path: 'buscar-vehiculos',
    loadComponent: () => import('./pages/vehiculos/buscar-vehiculos/buscar-vehiculos.page').then(m => m.BuscarVehiculosPage)
  },
  {
    path: 'hoja-vida/:vehiculoId',
    loadComponent: () => import('./pages/vehiculos/hoja-vida/hoja-vida.page').then(m => m.HojaVidaPage)
  },
  {
    path: 'orden/:clienteId/:vehiculoId/nueva',
    loadComponent: () => import('./pages/ordenes/form-orden/form-orden.page').then(m => m.FormOrdenPage)
  },
  {
    path: 'orden/:clienteId/:vehiculoId/:ordenId/editar',
    loadComponent: () => import('./pages/ordenes/form-orden/form-orden.page').then(m => m.FormOrdenPage)
  },
  {
    path: 'orden/:clienteId/:vehiculoId/:ordenId',
    loadComponent: () => import('./pages/ordenes/detalle-orden/detalle-orden.page').then(m => m.DetalleOrdenPage)
  },
  {
    path: 'notificaciones',
    loadComponent: () => import('./pages/notificaciones/notificaciones.page').then(m => m.NotificacionesPage)
  },
];