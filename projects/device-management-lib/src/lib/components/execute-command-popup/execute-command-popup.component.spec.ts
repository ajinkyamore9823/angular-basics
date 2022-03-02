import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExecuteCommandPopupComponent } from './execute-command-popup.component';

describe('ExecuteCommandPopupComponent', () => {
  let component: ExecuteCommandPopupComponent;
  let fixture: ComponentFixture<ExecuteCommandPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExecuteCommandPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExecuteCommandPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
