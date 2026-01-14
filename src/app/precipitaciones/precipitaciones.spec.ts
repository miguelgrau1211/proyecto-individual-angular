import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Precipitaciones } from './precipitaciones';

describe('Precipitaciones', () => {
  let component: Precipitaciones;
  let fixture: ComponentFixture<Precipitaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Precipitaciones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Precipitaciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
