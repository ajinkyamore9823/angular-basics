import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TCPopupComponent } from './t-c-popup.component';

describe('TCPopupComponent', () => {
  let component: TCPopupComponent;
  let fixture: ComponentFixture<TCPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TCPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TCPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
