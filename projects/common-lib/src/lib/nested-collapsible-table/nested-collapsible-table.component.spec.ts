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
});
