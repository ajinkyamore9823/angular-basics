import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaultResolutionPopupComponent } from './fault-resolution-popup.component';

describe('FaultResolutionPopupComponent', () => {
  let component: FaultResolutionPopupComponent;
  let fixture: ComponentFixture<FaultResolutionPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FaultResolutionPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FaultResolutionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
