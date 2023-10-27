import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertComponent } from './alert.component';

describe('AlertComponent', () => {
  let component: AlertComponent;
  let fixture: ComponentFixture<AlertComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AlertComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AlertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return true for error type', () => {
    component.type = 'error';
    expect(component.isErrorAlert()).toBe(true);
  });

  it('should return false for success type', () => {
    component.type = 'success';
    expect(component.isErrorAlert()).toBe(false);
  });

  it('should return true for unknown type', () => {
    component.type = 'warning'; // Assuming 'warning' is an unknown type
    expect(component.isErrorAlert()).toBe(true);
  });

});
