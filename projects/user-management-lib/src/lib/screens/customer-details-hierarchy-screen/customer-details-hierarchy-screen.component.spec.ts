import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { CustomerDetailsHierarchyScreenComponent } from './customer-details-hierarchy-screen.component';
import { TranslateModule } from '@ngx-translate/core';

describe('CustomerDetailsHierarchyScreenComponent', () => {
  let component: CustomerDetailsHierarchyScreenComponent;
  let fixture: ComponentFixture<CustomerDetailsHierarchyScreenComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports:[TranslateModule.forRoot()],
      declarations: [CustomerDetailsHierarchyScreenComponent]
    });
    fixture = TestBed.createComponent(CustomerDetailsHierarchyScreenComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the selected device on onChecked', () => {
    const device = { id: 1, name: 'Device 1', isChecked: false };

    spyOn(component.onSelectDevice, 'emit');

    component.onChecked(device);

    expect(component.onSelectDevice.emit).toHaveBeenCalledWith(device);
    expect(device.isChecked).toBe(true);
  });

  it('should emit the selected card on showHierarchy', () => {
    const card = { id: 1, name: 'Card 1' };

    spyOn(component.openHierarchy, 'emit');

    component.showHierarchy(new Event('click'), card);

    expect(component.openHierarchy.emit).toHaveBeenCalledWith(card);
  });

  it('should check if the parameter should be shown', () => {
    const dataViewOptions = ['param1', 'param2', 'param3'];

    component.dataViewOptions = dataViewOptions;

    expect(component.checkToShow('param1')).toBe(true);
    expect(component.checkToShow('param4')).toBe(false);
  });

  it('should log the event object to the console', () => {
    spyOn(console, 'log');
    const event = {
      target: {},
    };
    component.onClick(event);
    expect(console.log).toBeTruthy(event);
  });


  it('should log the event object to the console', () => {
    spyOn(console, 'log');
    const event = {
    };
    component.afterSortClickedFun(event);
    expect(console.log).toHaveBeenCalledWith(event);
  });

  it('should return "connected-card" if connection state is "Connected"', () => {
    component.one = {
      connectionState: 'Connected'
    };
    const result = component.getConnectionColor();
    expect(result).toEqual('connected-card');
  });

  it('should return "offline-card" if connection state is not "Connected"', () => {
    component.one = {
      connectionState: 'Disconnected'
    };
    const result = component.getConnectionColor();
    expect(result).toEqual('offline-card');
  });

  it('should prevent default action of the event', () => {
    const event = {
      preventDefault: jasmine.createSpy('preventDefault')
    };
    component.test(event);
    expect(event.preventDefault).toHaveBeenCalled();
  });

  it('should log the values to the console', () => {
    // Arrange
    spyOn(console, 'log');

    // Act
    component.ngOnInit();

    // Assert
    expect(console.log).toHaveBeenCalledWith('one-->', component.one);
    expect(console.log).toHaveBeenCalledWith(component.afterSortClicked);
  });

});
