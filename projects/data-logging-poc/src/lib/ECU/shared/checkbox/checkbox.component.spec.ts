import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckboxComponent } from './checkbox.component';

describe('CheckboxComponent', () => {
  let component: CheckboxComponent;
  let fixture: ComponentFixture<CheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckboxComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('CheckboxComponent', () => {
  let component: CheckboxComponent;
  let fixture: ComponentFixture<CheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckboxComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit checkboxChanged event with checked value', () => {
    const emitSpy = jest.spyOn(component.checkboxChanged, 'emit');
    const event = { target: { checked: true } };
    component.params = {};
    component.onCheckboxChanged(event);
    expect(emitSpy).toHaveBeenCalledWith({ checked: true });
  });

  it('should call onHeaderCheckboxToggle callback if present in params', () => {
    const callback = jest.fn();
    component.params = { onHeaderCheckboxToggle: callback };
    const event = { target: { checked: false } };
    const emitSpy = jest.spyOn(component.checkboxChanged, 'emit');
    component.onCheckboxChanged(event);
    expect(callback).toHaveBeenCalledWith(false);
    expect(emitSpy).toHaveBeenCalledWith({ checked: false });
  });
});

describe('CheckboxComponent agInit', () => {
  let component: CheckboxComponent;
  let fixture: ComponentFixture<CheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckboxComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should set params and update checked/disabled if checked is defined', () => {
    const params = { checked: true, disabled: true };
    component.agInit(params);
    expect(component.params).toBe(params);
    expect(component.checked).toBe(true);
    expect(component.disabled).toBe(true);
  });

  it('should set params and not update checked/disabled if checked is undefined', () => {
    component.checked = false;
    component.disabled = false;
    const params = { someOther: 123 };
    component.agInit(params);
    expect(component.params).toBe(params);
    expect(component.checked).toBe(false);
    expect(component.disabled).toBe(false);
  });

  it('should log params and return true', () => {
    const params = { foo: 'bar' };
    const logSpy = jest.spyOn(console, 'log').mockImplementation();
    const result = component.refresh(params);
    expect(logSpy).toHaveBeenCalledWith(params);
    expect(result).toBe(true);
    logSpy.mockRestore();
  });
});