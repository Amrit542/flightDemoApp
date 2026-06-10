import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelResults } from './hotel-results';

describe('HotelResults', () => {
  let component: HotelResults;
  let fixture: ComponentFixture<HotelResults>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HotelResults],
    }).compileComponents();

    fixture = TestBed.createComponent(HotelResults);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
