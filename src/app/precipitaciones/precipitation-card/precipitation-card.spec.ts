import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrecipitationCard } from './precipitation-card';

describe('PrecipitationCard', () => {
  let component: PrecipitationCard;
  let fixture: ComponentFixture<PrecipitationCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrecipitationCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrecipitationCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
