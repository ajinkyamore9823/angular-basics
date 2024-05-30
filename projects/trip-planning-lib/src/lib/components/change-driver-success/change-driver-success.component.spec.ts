import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeDriverSuccessComponent } from './change-driver-success.component';

describe('ChangeDriverSuccessComponent', () => {
  let component: ChangeDriverSuccessComponent;
  let fixture: ComponentFixture<ChangeDriverSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChangeDriverSuccessComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChangeDriverSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
