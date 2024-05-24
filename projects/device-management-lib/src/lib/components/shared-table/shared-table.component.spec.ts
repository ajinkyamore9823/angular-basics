import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedTableComponent } from './shared-table.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('SharedTableComponent', () => {
  let component: SharedTableComponent;
  let fixture: ComponentFixture<SharedTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SharedTableComponent ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SharedTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set the active tab', () => {
    const tab = 'Update';
  
    component.selectedTab(tab);
  
    expect(component.activeTab).toEqual(tab);
  });
  
  it('should emit rowClicked event and toggle expandedElement', () => {
    const element = { id: 1, name: 'Example' };
    const index = 0;
  
    // Subscribe to the rowClicked event
    let emittedEvent = null;
    component.rowClicked.subscribe((event) => {
      emittedEvent = event;
    });
  
    // Initially, expandedElement should be null
    expect(component.expandedElement).toBeUndefined();
  
    // Call the toggleRow method
    component.toggleRow(element, index);
  
    // Expect the emitted event to match the input parameters
    expect(emittedEvent).toEqual({ element, index });
  
    // Expect the expandedElement to be the toggled value
    expect(component.expandedElement).toEqual(element);
  
    // Call the toggleRow method again with the same element
    component.toggleRow(element, index);
  
    // Expect the expandedElement to be null after toggling
    expect(component.expandedElement).toBeNull();
  });

});
