import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormServicioPage } from './form-servicio.page';

describe('FormServicioPage', () => {
  let component: FormServicioPage;
  let fixture: ComponentFixture<FormServicioPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FormServicioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
