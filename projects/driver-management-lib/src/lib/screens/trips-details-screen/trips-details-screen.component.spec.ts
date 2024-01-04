import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripsDetailsScreenComponent } from './trips-details-screen.component';

describe('TripsDetailsScreenComponent', () => {
  let component: TripsDetailsScreenComponent;
  let fixture: ComponentFixture<TripsDetailsScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TripsDetailsScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripsDetailsScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
