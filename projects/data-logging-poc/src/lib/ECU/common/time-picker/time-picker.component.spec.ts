import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimePickerComponent } from './time-picker.component';
import { AssetUrlPipe } from '../../../single-spa/asset-url.pipe';
import { SimpleChanges } from '@angular/core';

describe('TimePickerComponent', () => {
  let component: TimePickerComponent;
  let fixture: ComponentFixture<TimePickerComponent>;
  let assetUrl: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimePickerComponent],
      providers: [{ provide: AssetUrlPipe, useValue: assetUrl }],
    }).compileComponents();

    fixture = TestBed.createComponent(TimePickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // correctly updates hours and minutes when valid time input is provided
  it('should update hours and minutes when valid time input is provided', () => {
    const component = new TimePickerComponent();
    const changes: SimpleChanges = {
      time: {
        currentValue: { hour: 5, minute: 30, second: 0 },
        previousValue: null,
        firstChange: true,
        isFirstChange: () => true,
      },
    };
    component.ngOnChanges(changes);
    expect(component.hours).toBe('05');
    expect(component.minutes).toBe('30');
  });

  // initializes hours and minutes from input time if provided
  it('should initialize hours and minutes from input time if provided', () => {
    const component = new TimePickerComponent();
    component.time = { hour: 9, minute: 5, second: 0 };
    component.ngOnInit();
    expect(component.hours).toBe('09');
    expect(component.minutes).toBe('05');
  });

  // initializes hours and minutes from current time if input time is not provided
  it('should initialize hours and minutes from current time if input time is not provided', () => {
    const component = new TimePickerComponent();
    component.ngOnInit();
    const now = new Date();
    const expectedHours = component.padSingleDigit(now.getHours());
    const expectedMinutes = component.padSingleDigit(now.getMinutes());
    expect(component.hours).toBe(expectedHours);
    expect(component.minutes).toBe(expectedMinutes);
  });
  // increases the hour by 1 when called
  it('should increase the hour by 1 when called', () => {
    const component = new TimePickerComponent();
    component.time = { hour: 10, minute: 0, second: 0 };
    component.ngOnInit();
    component.increaseHours();
    expect(component.hours).toBe('11');
  });

  // Decreases the hour by 1 when called
  it('should decrease the hour by 1 when called', () => {
    const component = new TimePickerComponent();
    component.time = { hour: 5, minute: 0, second: 0 };
    component.ngOnInit();
    component.decreaseHours();
    expect(component.hours).toBe('04');
  });

  // increases minutes by 1 when called
  it('should increase minutes by 1 when called', () => {
    const component = new TimePickerComponent();
    component.time = { hour: 10, minute: 30, second: 0 };
    component.ngOnInit();
    component.increaseMinutes();
    expect(component.minutes).toBe('31');
  });
  // Decreases the minute value by 1 when called
  it('should decrease the minute value by 1 when called', () => {
    const component = new TimePickerComponent();
    component.time = { hour: 10, minute: 30, second: 0 };
    component.ngOnInit();
    component.decreaseMinutes();
    expect(component.minutes).toBe('29');
  });
  // correctly adds a positive amount to the current time within limit
  it('should correctly add a positive amount to the current time within limit', () => {
    const component = new TimePickerComponent();
    const result = component.calculateTime('10', 5, 24);
    expect(result).toBe('15');
  });

  // returns '01' when input is 1
  it('should return "01" when input is 1', () => {
    const component = new TimePickerComponent();
    const result = component.padSingleDigit(1);
    expect(result).toBe('01');
  });

  // emits the correct time when hours and minutes are valid
  it('should emit the correct time when hours and minutes are valid', () => {
    const component = new TimePickerComponent();
    component.hours = '12';
    component.minutes = '30';
    component.seconds = 45;
    const emitSpy = jest.spyOn(component.timeChange, 'emit');

    component.emitTime();

    expect(emitSpy).toHaveBeenCalledWith({
      hour: 12,
      minute: 30,
      second: 45,
    });
  });

  // Adjusting hours by a positive amount correctly updates the hours
  it('should correctly update the hours when adjusting by a positive amount', () => {
    const component = new TimePickerComponent();
    component.time = { hour: 10, minute: 0, second: 0 };
    component.ngOnInit();
    component.adjustTime(2, 'hours');
    expect(component.hours).toBe('12');
  });
});
// onTimeInputKeydown tests
it('should call preventDefault and increaseHours when ArrowUp is pressed and unit is hours', () => {
  const component = new TimePickerComponent();
  const event = { key: 'ArrowUp', preventDefault: jest.fn() } as any as KeyboardEvent;
  const increaseHoursSpy = jest.spyOn(component, 'increaseHours');
  component.onTimeInputKeydown(event, 'hours');
  expect(event.preventDefault).toHaveBeenCalled();
  expect(increaseHoursSpy).toHaveBeenCalled();
});

it('should call preventDefault and increaseMinutes when ArrowUp is pressed and unit is minutes', () => {
  const component = new TimePickerComponent();
  const event = { key: 'ArrowUp', preventDefault: jest.fn() } as any as KeyboardEvent;
  const increaseMinutesSpy = jest.spyOn(component, 'increaseMinutes');
  component.onTimeInputKeydown(event, 'minutes');
  expect(event.preventDefault).toHaveBeenCalled();
  expect(increaseMinutesSpy).toHaveBeenCalled();
});

it('should call preventDefault and decreaseHours when ArrowDown is pressed and unit is hours', () => {
  const component = new TimePickerComponent();
  const event = { key: 'ArrowDown', preventDefault: jest.fn() } as any as KeyboardEvent;
  const decreaseHoursSpy = jest.spyOn(component, 'decreaseHours');
  component.onTimeInputKeydown(event, 'hours');
  expect(event.preventDefault).toHaveBeenCalled();
  expect(decreaseHoursSpy).toHaveBeenCalled();
});

it('should call preventDefault and decreaseMinutes when ArrowDown is pressed and unit is minutes', () => {
  const component = new TimePickerComponent();
  const event = { key: 'ArrowDown', preventDefault: jest.fn() } as any as KeyboardEvent;
  const decreaseMinutesSpy = jest.spyOn(component, 'decreaseMinutes');
  component.onTimeInputKeydown(event, 'minutes');
  expect(event.preventDefault).toHaveBeenCalled();
  expect(decreaseMinutesSpy).toHaveBeenCalled();
});

it('should not call preventDefault or any increase/decrease methods for other keys', () => {
  const component = new TimePickerComponent();
  const event = { key: 'a', preventDefault: jest.fn() } as any as KeyboardEvent;
  const increaseHoursSpy = jest.spyOn(component, 'increaseHours');
  const increaseMinutesSpy = jest.spyOn(component, 'increaseMinutes');
  const decreaseHoursSpy = jest.spyOn(component, 'decreaseHours');
  const decreaseMinutesSpy = jest.spyOn(component, 'decreaseMinutes');
  component.onTimeInputKeydown(event, 'hours');
  expect(event.preventDefault).not.toHaveBeenCalled();
  expect(increaseHoursSpy).not.toHaveBeenCalled();
  expect(increaseMinutesSpy).not.toHaveBeenCalled();
  expect(decreaseHoursSpy).not.toHaveBeenCalled();
  expect(decreaseMinutesSpy).not.toHaveBeenCalled();
});

it('should focus the hour input if hourInputRef is defined', () => {
  const component = new TimePickerComponent();
  const focusMock = jest.fn();
  component.hourInputRef = {
    nativeElement: { focus: focusMock }
  } as any;
  component.focusHour();
  expect(focusMock).toHaveBeenCalled();
});

it('should do nothing if hourInputRef is undefined', () => {
  const component = new TimePickerComponent();
  component.hourInputRef = undefined as any;
  expect(() => component.focusHour()).not.toThrow();
});

// Additional tests for code coverage

it('should wrap hours correctly when increasing past 23', () => {
  const component = new TimePickerComponent();
  component.time = { hour: 23, minute: 0, second: 0 };
  component.ngOnInit();
  component.increaseHours();
  expect(component.hours).toBe('00');
});

it('should wrap hours correctly when decreasing past 0', () => {
  const component = new TimePickerComponent();
  component.time = { hour: 0, minute: 0, second: 0 };
  component.ngOnInit();
  component.decreaseHours();
  expect(component.hours).toBe('23');
});

it('should wrap minutes correctly when increasing past 59 and increment hour', () => {
  const component = new TimePickerComponent();
  component.time = { hour: 10, minute: 59, second: 0 };
  component.ngOnInit();
  component.increaseMinutes();
  expect(component.minutes).toBe('00');
  expect(component.hours).toBe('11');
});

it('should wrap minutes correctly when decreasing past 0 and decrement hour', () => {
  const component = new TimePickerComponent();
  component.time = { hour: 10, minute: 0, second: 0 };
  component.ngOnInit();
  component.decreaseMinutes();
  expect(component.minutes).toBe('59');
  expect(component.hours).toBe('09');
});

it('should call focus and set firstFocusDone in ngAfterViewInit', (done) => {
  const component = new TimePickerComponent();
  const focusMock = jest.fn();
  component.hourInputRef = {
    nativeElement: { focus: focusMock }
  } as any;
  component.firstFocusDone = false;
  component.ngAfterViewInit();
  setTimeout(() => {
    expect(focusMock).toHaveBeenCalled();
    expect(component.firstFocusDone).toBe(true);
    done();
  }, 10);
});

it('should not focus if hourInputRef is undefined in ngAfterViewInit', (done) => {
  const component = new TimePickerComponent();
  component.hourInputRef = undefined as any;
  component.firstFocusDone = false;
  component.ngAfterViewInit();
  setTimeout(() => {
    expect(component.firstFocusDone).toBe(false);
    done();
  }, 10);
});

it('should not focus if firstFocusDone is true in ngAfterViewInit', (done) => {
  const component = new TimePickerComponent();
  const focusMock = jest.fn();
  component.hourInputRef = {
    nativeElement: { focus: focusMock }
  } as any;
  component.firstFocusDone = true;
  component.ngAfterViewInit();
  setTimeout(() => {
    expect(focusMock).not.toHaveBeenCalled();
    done();
  }, 10);
});

it('should pad double digit numbers correctly', () => {
  const component = new TimePickerComponent();
  expect(component.padSingleDigit(10)).toBe('10');
  expect(component.padSingleDigit(0)).toBe('00');
});

it('should adjustTime for minutes with no hour change', () => {
  const component = new TimePickerComponent();
  component.hours = '10';
  component.minutes = '15';
  component.seconds = 0;
  const emitSpy = jest.spyOn(component.timeChange, 'emit');
  component.adjustTime(1, 'minutes');
  expect(component.minutes).toBe('16');
  expect(component.hours).toBe('10');
  expect(emitSpy).toHaveBeenCalled();
});

it('should adjustTime for minutes with hour increment', () => {
  const component = new TimePickerComponent();
  component.hours = '10';
  component.minutes = '59';
  component.seconds = 0;
  const emitSpy = jest.spyOn(component.timeChange, 'emit');
  component.adjustTime(1, 'minutes');
  expect(component.minutes).toBe('00');
  expect(component.hours).toBe('11');
  expect(emitSpy).toHaveBeenCalled();
});

it('should adjustTime for minutes with hour decrement', () => {
  const component = new TimePickerComponent();
  component.hours = '10';
  component.minutes = '00';
  component.seconds = 0;
  const emitSpy = jest.spyOn(component.timeChange, 'emit');
  component.adjustTime(-1, 'minutes');
  expect(component.minutes).toBe('59');
  expect(component.hours).toBe('09');
  expect(emitSpy).toHaveBeenCalled();
});