import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaDepartamentosComponent } from './lista-departamentos';

describe('ListaDepartamentos', () => {
  let component: ListaDepartamentosComponent;
  let fixture: ComponentFixture<ListaDepartamentosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaDepartamentosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaDepartamentosComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
