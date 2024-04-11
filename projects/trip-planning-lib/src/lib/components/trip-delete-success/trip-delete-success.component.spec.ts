import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripDeleteSuccessComponent } from './trip-delete-success.component';

describe('TripDeleteSuccessComponent', () => {
  let component: TripDeleteSuccessComponent;
  let fixture: ComponentFixture<TripDeleteSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TripDeleteSuccessComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripDeleteSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
