import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDepartamentoComponent } from './form-departamento';

describe('FormDepartamento', () => {
  let component: FormDepartamentoComponent;
  let fixture: ComponentFixture<FormDepartamentoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormDepartamentoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormDepartamentoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
