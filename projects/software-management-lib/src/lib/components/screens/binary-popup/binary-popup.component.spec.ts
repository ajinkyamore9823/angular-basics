import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BinaryPopupComponent } from './binary-popup.component';

describe('BinaryPopupComponent', () => {
  let component: BinaryPopupComponent;
  let fixture: ComponentFixture<BinaryPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BinaryPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BinaryPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});
