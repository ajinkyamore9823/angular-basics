import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ScrollabelTabsComponent } from './scrollabel-tabs.component';

describe('ScrollabelTabsComponent', () => {
  let component: ScrollabelTabsComponent;
  let fixture: ComponentFixture<ScrollabelTabsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ScrollabelTabsComponent]
    });
    fixture = TestBed.createComponent(ScrollabelTabsComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`selectedIndex has default value`, () => {
    expect(component.selectedIndex).toEqual(0);
  });

  it(`leftTabIdx has default value`, () => {
    expect(component.leftTabIdx).toEqual(0);
  });

  it(`atStart has default value`, () => {
    expect(component.atStart).toEqual(true);
  });

  it(`atEnd has default value`, () => {
    expect(component.atEnd).toEqual(false);
  });

  it(`showBtn has default value`, () => {
    expect(component.showBtn).toEqual(true);
  });

  it(`scrollable has default value`, () => {
    expect(component.scrollable).toEqual(true);
  });

  it(`activeTabIndex has default value`, () => {
    expect(component.activeTabIndex).toEqual(0);
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'selectTab').and.callThrough();
  //     spyOn(component, 'changeTab').and.callThrough();
  //     spyOn(component, 'changeSftCampBtn').and.callThrough();
  //     spyOn(component, 'changeSaveTab').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.selectTab).toHaveBeenCalled();
  //     expect(component.changeTab).toHaveBeenCalled();
  //     expect(component.changeSftCampBtn).toHaveBeenCalled();
  //     expect(component.changeSaveTab).toHaveBeenCalled();
  //   });
  // });

  // describe('selectTab', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'scrollTab').and.callThrough();
  //     component.selectTab();
  //     expect(component.scrollTab).toHaveBeenCalled();
  //   });
  // });
});
