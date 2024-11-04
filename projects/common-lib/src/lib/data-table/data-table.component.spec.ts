import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataTableLibComponent } from './data-table.component';
import { TranslateModule } from '@ngx-translate/core';

describe('DataTableLibComponent', () => {
  let component: DataTableLibComponent;
  let fixture: ComponentFixture<DataTableLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DataTableLibComponent ],
      imports:[TranslateModule.forRoot()]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DataTableLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should log the "Activate Event" message with the event parameter', () => {
    const consoleSpy = spyOn(console, 'log');
    const event = { /* create your event object as needed */ };

    component.onActivate(event);

    // Expect the console.log method to have been called with the expected message and event.
    expect(consoleSpy).toHaveBeenCalledWith('Activate Event', event);
  });

  it('should emit an event with the provided data', () => {
    const eventData = { /* create your test data as needed */ };
    const emitSpy = spyOn(component.setSelected, 'next');

    component.sendRowDetails(eventData);

    // Expect the EventEmitter to have emitted the provided data
    expect(emitSpy).toHaveBeenCalledWith(eventData);
  });

  it('should log the event and update the "cols" property', () => {
    const event = 'col1,col2,col3'; // Example event data (comma-separated columns)
    const consoleSpy = spyOn(console, 'log');

    component.afterColSelect(event);

    // Expect the "cols" property to have been updated with the split columns
    expect(component.cols).toEqual(['col1', 'col2', 'col3']);

    // Expect the console.log method to have been called with the event
    expect(consoleSpy).toHaveBeenCalledWith(event);
  });

  it('should log the "Select Event", update the "selected" property, and emit an event', () => {
    const eventData = [{ id: 1 }, { id: 2 }]; // Example selected data
    const emitSpy = spyOn(component.setSelected, 'next');

    component.onSelect({ selected: eventData });

    // Expect the "selected" property to be updated with "isChecked" property set to true
    expect(component.selected).toEqual(eventData.map(el => ({ ...el, isChecked: true })));

    // Expect the EventEmitter to have emitted the updated "selected" data
    expect(emitSpy).toHaveBeenCalledWith(component.selected);
  });

  it('should return an empty object from getRowClass method', () => {
    const row = { /* create a sample row object */ };
    const result = component.getRowClass(row);
    expect(result).toEqual({});
  });

});
