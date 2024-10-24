import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { TrimFormFieldDirective } from './trim-form-field.directive';

@Component({
  template: '<input TrimFormField [(ngModel)]="testModel" [trim]="trimType" [type]="inputType">'
})
class TestComponent {
  testModel: string;
  trimType: string = '';
  inputType: string = 'text';
}

describe('TrimFormFieldDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let inputEl: DebugElement;
  let directive: TrimFormFieldDirective;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [TestComponent, TrimFormFieldDirective]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    inputEl = fixture.debugElement.query(By.directive(TrimFormFieldDirective));
    directive = inputEl.injector.get(TrimFormFieldDirective);
    fixture.detectChanges();
  });

  it('should create an instance', () => {
    expect(directive).toBeTruthy();
  });

  it('should set type correctly', () => {
    directive.type = 'password';
    expect(directive['_type']).toBe('password');

    directive.type = '';
    expect(directive['_type']).toBe('text');
  });

  it('should update value on blur', () => {
    const input = inputEl.nativeElement;
    input.value = '  test  ';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();

    expect(component.testModel).toBe('test');
  });

  it('should not trim when trim type is set', () => {
    component.trimType = 'blur';
    fixture.detectChanges();

    const input = inputEl.nativeElement;
    input.value = '  test  ';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();

    expect(component.testModel).toBe('test');
  });

  it('should write value correctly', () => {
    directive.writeValue('test');
    expect(inputEl.nativeElement.value).toBe('test');

    directive.writeValue('');
    expect(inputEl.nativeElement.value).toBe('');

    directive.writeValue(undefined);
    expect(inputEl.nativeElement.value).toBe('');

    directive.writeValue(null);
    expect(inputEl.nativeElement.value).toBe('');
  });

  it('should set disabled state', () => {
    directive.setDisabledState(true);
    expect(inputEl.nativeElement.disabled).toBe(true);

    directive.setDisabledState(false);
    expect(inputEl.nativeElement.disabled).toBe(false);
  });

  it('should register onChange and onTouched functions', () => {
    const onChangeFn = jasmine.createSpy('onChange');
    const onTouchedFn = jasmine.createSpy('onTouched');

    directive.registerOnChange(onChangeFn);
    directive.registerOnTouched(onTouchedFn);

    directive['onChange']('test');
    directive['onTouched']();

    expect(onChangeFn).toHaveBeenCalledWith('test');
    expect(onTouchedFn).toHaveBeenCalled();
  });

  it('should update cursor position for text inputs', () => {
    const input = inputEl.nativeElement;
    spyOn(input, 'setSelectionRange');

    directive['setCursorPointer'](3, true);
    expect(input.setSelectionRange).toHaveBeenCalledWith(3, 3);
  });

  it('should not update cursor position for non-text inputs', () => {
    component.inputType = 'number';
    fixture.detectChanges();

    const input = inputEl.nativeElement;
    spyOn(input, 'setSelectionRange');

    directive['setCursorPointer'](3, true);
    expect(input.setSelectionRange).not.toHaveBeenCalled();
  });

  it('should update value and trigger change detection', () => {
    const onChangeSpy = jasmine.createSpy('onChange');
    directive.registerOnChange(onChangeSpy);

    // Simulate input change
    inputEl.nativeElement.value = '  test  ';
    inputEl.nativeElement.dispatchEvent(new Event('input'));
    
    // Simulate blur event
    inputEl.nativeElement.dispatchEvent(new Event('blur'));
    
    // Force change detection
    fixture.detectChanges();

    // Check if the value was trimmed
    expect(directive['_value']).toBe('test');
    
    // Check if onChange was called with the trimmed value
    expect(onChangeSpy).toHaveBeenCalledWith('test');
  });

  it('should set attribute when type is not text', () => {
    directive.type = 'password';
    const input = inputEl.nativeElement;
    spyOn(input, 'setAttribute');
  
    directive.writeValue('test');
  
    fixture.detectChanges();
  
    expect(input.setAttribute).toHaveBeenCalledTimes(1);
    expect(input.getAttribute('value')).toBe(null);
  });
});