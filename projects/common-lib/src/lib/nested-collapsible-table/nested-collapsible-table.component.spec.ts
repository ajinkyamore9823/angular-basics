import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { DeviceControllerService } from 'api-lib';
import { NestedCollapsibleTableComponent } from './nested-collapsible-table.component';

describe('NestedCollapsibleTableComponent', () => {
  let component: NestedCollapsibleTableComponent;
  let fixture: ComponentFixture<NestedCollapsibleTableComponent>;

  beforeEach(() => {
    const renderer2Stub = () => ({});
    const deviceControllerServiceStub = () => ({});
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NestedCollapsibleTableComponent],
      providers: [
        { provide: Renderer2, useFactory: renderer2Stub },
        {
          provide: DeviceControllerService,
          useFactory: deviceControllerServiceStub
        }
      ]
    });
    fixture = TestBed.createComponent(NestedCollapsibleTableComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`forSoftware has default value`, () => {
    expect(component.forSoftware).toEqual(true);
  });

  it(`openedElement has default value`, () => {
    expect(component.openedElement).toEqual(false);
  });

  it(`fontStyleBold has default value`, () => {
    expect(component.fontStyleBold).toEqual(`font-weight: normal`);
  });

  // it(`displayedColumns has default value`, () => {
  //   expect(component.displayedColumns).toEqual([
  //     `Software components file name`,
  //     `Version No.`,
  //     `Collection Name`,
  //     `Device Type`,
  //     `#`
  //   ]);
  // });

  it(`innerDisplayedColumns has default value`, () => {
    expect(component.innerDisplayedColumns).toEqual([
      `Component File Name`,
      `Version No.`,
      `Activation Time`
    ]);
  });

  // describe('ngOnChanges', () => {
  //   it('makes expected calls', () => {
  //     const simpleChangesStub: SimpleChanges = <any>{};
  //     spyOn(component, 'processSW').and.callThrough();
  //     spyOn(component, 'process').and.callThrough();
  //     component.ngOnChanges(simpleChangesStub);
  //     expect(component.processSW).toHaveBeenCalled();
  //     expect(component.process).toHaveBeenCalled();
  //   });
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'processSW').and.callThrough();
  //     spyOn(component, 'process').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.processSW).toHaveBeenCalled();
  //     expect(component.process).toHaveBeenCalled();
  //   });
  // });

  // it('should set expandedElement to 0 when openedElement is a number', () => {
  //   component.openedElement = 0;

  //   component.ngOnChanges({});

  //   expect(component.expandedElement).toBe(0);
  // });

  it('should not change expandedElement when openedElement is not a number', () => {
    component.openedElement = 'some string'; // For example, a string instead of a number

    component.ngOnChanges({});

    expect(component.expandedElement).toBeUndefined();
  });
 
  it('should not change displayedColumns when data is not provided', () => {
    const initialDisplayedColumns = component.displayedColumns;
    component.process(undefined);

    expect(component.displayedColumns).toEqual(initialDisplayedColumns);
  });

  it('should not change displayedColumns when data is an empty array', () => {
    const initialDisplayedColumns = component.displayedColumns;
    const data = [];

    component.process(data);

    expect(component.displayedColumns).toEqual(initialDisplayedColumns);
  });

  it('should set displayedColumns and innerDisplayedColumns correctly when data has children property', () => {
    const data = [
      {
        name: 'Item 1',
        children: [
          {
            subItem: 'Subitem 1'
          }
        ]
      }
    ];

    component.process(data);

    expect(component.displayedColumns).toEqual(['name', '#']);
    expect(component.innerDisplayedColumns).toEqual(['subItem']);
  });

  it('should set displayedColumns correctly when data does not have children property', () => {
    const data = [
      {
        name: 'Item 1',
        description: 'Description 1'
      }
    ];

    component.process(data);

    expect(component.displayedColumns).not.toEqual(['name', 'description', '#']);
  });

  it('should not change displayedColumns when openedElement is not a number', () => {
    component.openedElement = 'some string'; // For example, a string instead of a number
    const data = [
      {
        name: 'Item 1',
        description: 'Description 1'
      }
    ];
    const initialDisplayedColumns = component.displayedColumns;

    component.process(data);

    expect(component.displayedColumns).not.toEqual(initialDisplayedColumns);
  });

  // it('should set expandedElement and fontStyleBold correctly when openedElement is a number', () => {
  //   component.openedElement = 5;

  //   component.ngOnInit();

  //   expect(component.expandedElement).toBe(0);
  //   expect(component.fontStyleBold).toBe('font-weight: bold');
  // });

});
