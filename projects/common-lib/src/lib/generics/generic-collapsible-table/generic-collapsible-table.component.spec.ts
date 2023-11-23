import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericCollapsibleTableComponent } from './generic-collapsible-table.component';

describe('GenericCollapsibleTableComponent', () => {
  let component: GenericCollapsibleTableComponent;
  let fixture: ComponentFixture<GenericCollapsibleTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GenericCollapsibleTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenericCollapsibleTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should set expandedElement to the clicked element if it has submanifest', () => {
    const element = {
      submanifest: [1, 2, 3],
    };
    component.toggleRow(element);
    expect(component.expandedElement).toBe(element);
  });

  it('should set expandedElement to null if the clicked element does not have submanifest', () => {
    const element = {
    };
    component.toggleRow(element);
    expect(component.expandedElement).toBeUndefined();
  });

  it('should set expandedElement to null if the clicked element has an empty submanifest', () => {
    const element = {
      submanifest: [],
    };
    component.toggleRow(element);
    expect(component.expandedElement).toBeUndefined();
  });
});
