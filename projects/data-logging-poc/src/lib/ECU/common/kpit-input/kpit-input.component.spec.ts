import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KpitInputComponent } from './kpit-input.component';
import { AssetUrlPipe } from '../../../single-spa/asset-url.pipe';

describe('KpitInputComponent', () => {
  let component: KpitInputComponent;
  let fixture: ComponentFixture<KpitInputComponent>;
  let assetUrl: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KpitInputComponent],
      providers: [{ provide: AssetUrlPipe, useValue: assetUrl }],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KpitInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should emit change event with input value when onInputChange method is called', () => {
    const spy = jest.spyOn(component.textChange, 'emit');
    const inputValue = 'Test Value';
    const event = { target: { value: inputValue } } as unknown as Event;
    component.onInputChange(event);
    expect(spy).toHaveBeenCalledWith(inputValue);
  });

  it('should update coordinates on mousemove event', () => {
    const fakeMouseEvent = new MouseEvent('mousemove', {
      clientX: 100,
      clientY: 200,
    });
    component.onMouseMove(fakeMouseEvent);
    expect(component.coordinates).toBe('100,200');
  });

  it('should have custom class applied when customClass input is provided', () => {
    const customClass = 'custom-class';
    component.customClass = customClass;
    fixture.detectChanges();
    const inputElement = fixture.nativeElement.querySelector('.custom-class');
    expect(inputElement).toBeTruthy();
  });

  it('should render placeholder when placeHolder input is provided', () => {
    const placeholderText = 'Test Placeholder';
    component.placeHolder = placeholderText;
    fixture.detectChanges();
    const inputElement = fixture.nativeElement.querySelector('input');
    expect(inputElement.placeholder).toBe(placeholderText);
  });

  it('should disable input when disabled input is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    const inputElement = fixture.nativeElement.querySelector('input');
    expect(inputElement.disabled).toBe(true);
  });

  it('should emit change event with input value when onBlur method is called', () => {
    const spy = jest.spyOn(component.inputBlur, 'emit');
    component.onBlur();
    expect(spy).toHaveBeenCalled();
  });

  it('should emit change event with input value when onFocus method is called', () => {
    const spy = jest.spyOn(component.inputFocus, 'emit');
    component.onFocus();
    expect(spy).toHaveBeenCalled();
  });

  it('should emit enterKeyDown when Enter key is pressed', () => {
  const spy = jest.spyOn(component.enterKeyDown, 'emit');
  const event = { key: 'Enter' } as KeyboardEvent;
  component.onKeyUp(event);
  expect(spy).toHaveBeenCalled();
});

it('should not emit enterKeyDown when key is not Enter', () => {
  const spy = jest.spyOn(component.enterKeyDown, 'emit');
  const event = { key: 'a' } as KeyboardEvent;
  component.onKeyUp(event);
  expect(spy).not.toHaveBeenCalled();
});
});
