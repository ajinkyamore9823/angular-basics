import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { NestedTabTableComponent } from './nested-tab-table.component';

describe('NestedTabTableComponent', () => {
  let component: NestedTabTableComponent;
  let fixture: ComponentFixture<NestedTabTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NestedTabTableComponent]
    });
    fixture = TestBed.createComponent(NestedTabTableComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`forSoftware has default value`, () => {
    expect(component.forSoftware).toEqual(true);
  });

  it(`activeTab has default value`, () => {
    expect(component.activeTab).toEqual(`Update`);
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([`Update`, `Configuration tables`]);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `Software components file name`,
      `Version No.`,
      `Collection Name`,
      `Device Type`,
      `#`
    ]);
  });

  describe('ngOnChanges', () => {
    it('makes expected calls', () => {
      const simpleChangesStub: SimpleChanges = <any>{};
      spyOn(component, 'process').and.callThrough();
      component.ngOnChanges(simpleChangesStub);
      expect(component.process).toHaveBeenCalled();
    });
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      spyOn(component, 'process').and.callThrough();
      component.ngOnInit();
      expect(component.process).toHaveBeenCalled();
    });
  });
});
