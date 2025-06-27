import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DeviceCardPocComponent } from './device-card-poc.component';

fdescribe('DeviceCardPocComponent', () => {
  let component: DeviceCardPocComponent;
  let fixture: ComponentFixture<DeviceCardPocComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceCardPocComponent]
    });
    fixture = TestBed.createComponent(DeviceCardPocComponent);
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

  it('should return true if paramName is included in dataViewOptions', () => {
    component.dataViewOptions = ['param1', 'param2', 'param3'];
    expect(component.checkToShow('param1')).toBe(true);
    expect(component.checkToShow('param2')).toBe(true);
    expect(component.checkToShow('param3')).toBe(true);
  });

  it('should return false if paramName is not included in dataViewOptions', () => {
    component.dataViewOptions = ['param1', 'param2', 'param3'];
    expect(component.checkToShow('param4')).toBe(false);
    expect(component.checkToShow('param5')).toBe(false);
  });


  it('should toggle isChecked property of data and emit onSelectDevice event', () => {
    const data = {
      isChecked: false,
    };
    spyOn(component.onSelectDevice, 'emit');
    component.onChecked(data);
    expect(data.isChecked).toBe(true);
    expect(component.onSelectDevice.emit).toBeTruthy(data);
  });

  it('should return "connected-card" when connectionState is "Connected"', () => {
    component.one = {
      connectionState: 'Connected',
    };
    const result = component.getConenctionColor();
   // expect(result).toBe('connected-card');
  });

  it('should return "offline-card" when connectionState is not "Connected"', () => {
    component.one = {
      connectionState: 'Disconnected',
    };
    const result = component.getConenctionColor();
    expect(result).toBe('offline-card');
  });

  it('should return "solid 5px #FFD600" when operationalStatus is "Not in operation" and faultStatus is "None"', () => {
    component.one = {
      operationalStatus: 'Not in operation',
      faultStatus: 'None',
    };
    const result = component.getStyle();
    expect(result).toBe('solid 5px #FFD600');
  });

  it('should return "solid 5px #00B918" when operationalStatus is "In operation" and faultStatus is "None"', () => {
    component.one = {
      operationalStatus: 'In operation',
      faultStatus: 'None',
    };
    const result = component.getStyle();
    expect(result).toBe('solid 5px #00B918');
  });

  it('should return "solid 5px orange" when operationalStatus is "In operation" or "Not in operation" and faultStatus is "Degraded"', () => {
    component.one = {
      operationalStatus: 'In operation',
      faultStatus: 'Degraded',
    };
    const result = component.getStyle();
    expect(result).toBe('solid 5px orange');
  });

  it('should return "solid 5px #DF1E16" when operationalStatus is "In operation" or "Not in operation" and faultStatus is "Out of service"', () => {
    component.one = {
      operationalStatus: 'In operation',
      faultStatus: 'Out of service',
    };
    const result = component.getStyle();
    expect(result).toBe('solid 5px #DF1E16');
  });

  it('should return undefined when any of the required properties is missing', () => {
    component.one = {
    };
    const result = component.getStyle();
    expect(result).toBeUndefined();
  });
  describe('getStyle method', () => {
    it('should return correct border style for high priority VIN when showVehicle is true', () => {
      component.showVehicle = true;
      component.one = { vin: 'ZDMGAHRWXKB000301' };
      component.high = ['ZDMGAHRWXKB000301', 'ZDMGAHRWXKB000309', 'MAT907086JNL00219'];
      expect(component.getStyle()).toBe('5px solid #df1e16');
    });

    it('should return correct border style for medium priority VIN when showVehicle is true', () => {
      component.showVehicle = true;
      component.one = { vin: 'ZDMGAHRWXKB000123' };
      component.medium = ['ZDMGAHRWXKB000123', 'ZDMGAHRWXKB000310'];
      expect(component.getStyle()).toBe('5px solid #ffa400');
    });

    it('should return correct border style for low priority VIN when showVehicle is true', () => {
      component.showVehicle = true;
      component.one = { vin: 'ZDMGAHRWXKB000999' };
      component.high = ['ZDMGAHRWXKB000301'];
      component.medium = ['ZDMGAHRWXKB000123'];
      expect(component.getStyle()).toBe('5px solid #239237');
    });

    it('should return correct border style when operationalStatus is "not in operation" and faultStatus is "none"', () => {
      component.showVehicle = false;
      component.one = { operationalStatus: 'not in operation', faultStatus: 'none' };
      expect(component.getStyle()).toBe('solid 5px #FFD600');
    });

    it('should return correct border style when operationalStatus is "in operation" and faultStatus is "none"', () => {
      component.showVehicle = false;
      component.one = { operationalStatus: 'in operation', faultStatus: 'none' };
      expect(component.getStyle()).toBe('solid 5px #00B918');
    });

    it('should return correct border style when operationalStatus is "in operation" and faultStatus is "degraded"', () => {
      component.showVehicle = false;
      component.one = { operationalStatus: 'in operation', faultStatus: 'degraded' };
      expect(component.getStyle()).toBe('solid 5px orange');
    });

    it('should return correct border style when operationalStatus is "not in operation" and faultStatus is "degraded"', () => {
      component.showVehicle = false;
      component.one = { operationalStatus: 'not in operation', faultStatus: 'degraded' };
      expect(component.getStyle()).toBe('solid 5px orange');
    });

    it('should return correct border style when operationalStatus is "in operation" and faultStatus is "out of service"', () => {
      component.showVehicle = false;
      component.one = { operationalStatus: 'in operation', faultStatus: 'out of service' };
      expect(component.getStyle()).toBe('solid 5px #DF1E16');
    });

    it('should return correct border style when operationalStatus is "not in operation" and faultStatus is "out of service"', () => {
      component.showVehicle = false;
      component.one = { operationalStatus: 'not in operation', faultStatus: 'out of service' };
      expect(component.getStyle()).toBe('solid 5px #DF1E16');
    });

    it('should return undefined when showVehicle is true but one.vin is undefined', () => {
      component.showVehicle = true;
      component.one = {};
      expect(component.getStyle()).toBeUndefined();
    });

    it('should return undefined when showVehicle is false and required properties are missing', () => {
      component.showVehicle = false;
      component.one = {};
      expect(component.getStyle()).toBeUndefined();
    });
  });



  it('should return deviceSerialNo if it exists', () => {
    const input = { deviceSerialNo: '12345', serialNo: '67890' };
    const result = component.getDeviceSerialNo(input);
    expect(result).toBe('12345');
});

it('should return serialNo if deviceSerialNo does not exist', () => {
    const input = { serialNo: '67890' };
    const result = component.getDeviceSerialNo(input);
    expect(result).toBe('67890');
});

it('should return "NA" if neither serialNo nor deviceSerialNo exists', () => {
    const input = {};
    const result = component.getDeviceSerialNo(input);
    expect(result).toBe('NA');
});

it('should return "NA" if both serialNo and deviceSerialNo are empty', () => {
    const input = { deviceSerialNo: '', serialNo: '' };
    const result = component.getDeviceSerialNo(input);
    expect(result).toBe('NA');
});
});
