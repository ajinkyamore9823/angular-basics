import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SelectSearchComponent } from './select-search.component';

describe('SelectSearchComponent', () => {
  let component: SelectSearchComponent;
  let fixture: ComponentFixture<SelectSearchComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SelectSearchComponent]
    });
    fixture = TestBed.createComponent(SelectSearchComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`disabled has default value`, () => {
    expect(component.disabled).toEqual(false);
  });

  it(`showMenu has default value`, () => {
    expect(component.showMenu).toEqual(false);
  });

  it(`optionCheckArr has default value`, () => {
    expect(component.optionCheckArr).toEqual([]);
  });

  it(`selectedOptionArr has default value`, () => {
    expect(component.selectedOptionArr).toEqual([]);
  });

  it(`dataFound has default value`, () => {
    expect(component.dataFound).toEqual(false);
  });

  it(`showSelectAll has default value`, () => {
    expect(component.showSelectAll).toEqual(true);
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  // it('checkIfAllSelected', () => {
  //   spyOn(component, 'checkIfAllSelected').and.callThrough();
  //   component.checkIfAllSelected();
  //   expect(component.checkIfAllSelected).toHaveBeenCalled();
  // });

  it('ngOnChanges', () => {
    spyOn(component, 'ngOnChanges').and.callThrough();
    component.ngOnChanges('');
    expect(component.ngOnChanges).toHaveBeenCalled();
  });

  // fit('getSelectedOptions', () => {
  //   component.getSelectedOptions('');
  //   expect(component.getSelectedOptions).toHaveBeenCalled();
  // });
});
