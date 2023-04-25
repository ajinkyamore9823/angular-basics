import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DeviceCardComponent } from './device-card.component';

describe('DeviceCardComponent', () => {
  let component: DeviceCardComponent;
  let fixture: ComponentFixture<DeviceCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceCardComponent]
    });
    fixture = TestBed.createComponent(DeviceCardComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  // it('checkToShow', () => {
  //   spyOn(component, 'checkToShow').and.callThrough();
  //   component.checkToShow('');
  //   expect(component.checkToShow).toHaveBeenCalled();
  // });

  // it('onChecked', () => {
  //   spyOn(component, 'onChecked').and.callThrough();
  //   component.onChecked('');
  //   expect(component.onChecked).toHaveBeenCalled();
  // });

  // it('getConenctionColor', () => {
  //   spyOn(component, 'getConenctionColor').and.callThrough();
  //   component.getConenctionColor();
  //   expect(component.getConenctionColor).toHaveBeenCalled();
  // });
});
