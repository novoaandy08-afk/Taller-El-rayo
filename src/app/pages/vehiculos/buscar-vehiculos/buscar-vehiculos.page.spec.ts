import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BuscarVehiculosPage } from './buscar-vehiculos.page';

describe('BuscarVehiculosPage', () => {
  let component: BuscarVehiculosPage;
  let fixture: ComponentFixture<BuscarVehiculosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BuscarVehiculosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
