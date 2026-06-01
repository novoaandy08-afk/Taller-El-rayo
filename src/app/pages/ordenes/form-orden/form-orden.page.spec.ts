import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormOrdenPage } from './form-orden.page';

describe('FormOrdenPage', () => {
  let component: FormOrdenPage;
  let fixture: ComponentFixture<FormOrdenPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FormOrdenPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
