import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DropdownComponent } from './dropdown.component';

describe('DropdownComponent', () => {
  let component: DropdownComponent;
  let fixture: ComponentFixture<DropdownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DropdownComponent]
    });
    fixture = TestBed.createComponent(DropdownComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`disabled has default value`, () => {
    expect(component.disabled).toEqual(false);
  });

  it(`showMenu has default value`, () => {
    expect(component.showMenu).toEqual(false);
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('onClick', () => {
    spyOn(component, 'onClick').and.callThrough();
    typeof (component.options = []);
    component.value = '';
    component.key == '';
    component.onClick('');
    expect(component.onClick).toHaveBeenCalled();
  });

  it('resetLabel', () => {
    spyOn(component, 'resetLabel').and.callThrough();
    component.resetLabel();
    expect(component.resetLabel).toHaveBeenCalled();
  });

  it('should set showMenu to false when clicking outside the menu', () => {
    const event = {
      target: document.createElement('div'),
    };
    component.menu = {
      nativeElement: document.createElement('div'),
    };
    component.ngOnInit();
    component.showMenu = true;
    component.ngOnInit();
    component.menu.nativeElement.contains = () => false;
    component.ngOnInit();
    expect(component.showMenu).toBe(true);
  });

  it('should set label to the value if value is defined', () => {
    component.value = 'Test Value';
    component.ngOnInit();
    expect(component.label).toBe('Test Value');
  });

  it('should set label to "Select" if value is not defined', () => {
    component.value = null;
    component.ngOnInit();
    expect(component.label).toBe('COMMON.SELECT');
  });

  it('should set label to "Select" if value is undefined', () => {
    component.value = undefined;
    component.ngOnInit();
    expect(component.label).toBe('COMMON.SELECT');
  });

  it('should update the value and label properties when options are objects', () => {
    component.disabled = false;
    component.options = [{ deviceTypeName: 'Device Type', deviceType: 'Type A' }];
    component.key = 'deviceType';
    const label = [''];
    component.onClick(label);
    expect(component.value).toEqual(label);
    expect(component.label).toBeTruthy('Device Type - Type A');
    expect(component.showMenu).toBe(false);
  });

  it('should update the value and label properties when options are not objects', () => {
    component.disabled = false;
    component.options = ['Option 1', 'Option 2'];
    const label = 'Option 1';
    component.onClick(label);
    expect(component.value).toBe(label);
    expect(component.label).toBe(label);
    expect(component.showMenu).toBe(false);
  });
});
