import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HojaVidaPage } from './hoja-vida.page';

describe('HojaVidaPage', () => {
  let component: HojaVidaPage;
  let fixture: ComponentFixture<HojaVidaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HojaVidaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
