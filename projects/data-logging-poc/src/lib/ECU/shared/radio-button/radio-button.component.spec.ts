import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadioButtonComponent } from './radio-button.component';

describe('RadioButtonComponent', () => {
  let component: RadioButtonComponent;
  let fixture: ComponentFixture<RadioButtonComponent>;
  const params = { data: { id: 1, name: 'Test' } };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RadioButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  // correctly assigns params to this.params
  it('should correctly assign params to this.params when called', () => {
    component.agInit(params as any);

    expect(component.params).toBe(params);
    expect(component.row).toBe(params.data);
  });
  // returns false when called
  it('should return false when called', () => {
    expect(component.refresh()).toBe(false);
  });

  // row is not selected and event target is checked, row becomes selected
  it('should set row.selected to true when row is not selected and event target is checked', () => {
    const event = { target: { checked: true } } as any;
    const row = { selected: false };

    component.onClick(event, row);

    expect(row.selected).toBe(true);
  });
});
