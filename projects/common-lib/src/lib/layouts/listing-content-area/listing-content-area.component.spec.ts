import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';
import { ListingContentAreaComponent } from './listing-content-area.component';
import { TranslateModule } from '@ngx-translate/core';

describe('ListingContentAreaComponent', () => {
  let component: ListingContentAreaComponent;
  let fixture: ComponentFixture<ListingContentAreaComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({ getPersist: string => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ListingContentAreaComponent],
      imports:[TranslateModule.forRoot()],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(ListingContentAreaComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      component.ngOnInit();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
    });
  });

  it('should emit the event when mapClickedEvent is called', () => {
    // Arrange
    const mockEvent = { /* your mock event data here */ };
    spyOn(component.mapClicked, 'emit');

    // Act
    component.mapClickedEvent(mockEvent);

    // Assert
    expect(component.mapClicked.emit).toHaveBeenCalledWith(mockEvent);
    // You can also check if the console.log was called if needed
  });

  it('should emit the event when filterClickedEvent is called', () => {
    // Arrange
    const mockEvent = { /* your mock event data here */ };
    spyOn(component.filterClicked, 'emit');

    // Act
    component.filterClickedEvent(mockEvent);

    // Assert
    expect(component.filterClicked.emit).toHaveBeenCalledWith(mockEvent);
    // You can also check if the console.log was called if needed
  });

  it('should emit the event and log to the console when updatedDevicesEvent is called', () => {
    // Arrange
    const mockEvent = { /* your mock event data here */ };
    spyOn(component.updatedDevices, 'emit');
    spyOn(console, 'log');

    // Act
    component.updatedDevicesEvent(mockEvent);

    // Assert
    expect(component.updatedDevices.emit).toHaveBeenCalledWith(mockEvent);
    expect(console.log).toHaveBeenCalledWith('devices event in content', mockEvent);
  });

  it('should emit the event when afterSelectingViewDevices is called', () => {
    // Arrange
    const mockEvent = { /* your mock event data here */ };
    spyOn(component.viewDevicesClicked, 'emit');

    // Act
    component.afterSelectingViewDevices(mockEvent);

    // Assert
    expect(component.viewDevicesClicked.emit).toHaveBeenCalledWith(mockEvent);
  });

  it('should emit the event when vehicleChange is called', () => {
    spyOn(component.onGetVehicle, 'emit');
    component.vehicleChange();
    expect(component.onGetVehicle.emit).toHaveBeenCalledTimes(1);
    expect(component.onGetVehicle.emit).toHaveBeenCalledWith();
  });

  it('should emit the event when emitGetAllDevice is called', () => {
    spyOn(component.getAllDevices, 'emit');
    component.emitGetAllDevice();
    expect(component.getAllDevices.emit).toHaveBeenCalledTimes(1);
    expect(component.getAllDevices.emit).toHaveBeenCalledWith();
  });

});
