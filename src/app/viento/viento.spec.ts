import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Viento } from './viento';

describe('Viento', () => {
  let component: Viento;
  let fixture: ComponentFixture<Viento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Viento]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Viento);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
