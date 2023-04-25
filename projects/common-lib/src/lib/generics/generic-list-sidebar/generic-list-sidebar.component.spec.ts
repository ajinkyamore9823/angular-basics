import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { GenericListSidebarComponent } from './generic-list-sidebar.component';

describe('GenericListSidebarComponent', () => {
  let component: GenericListSidebarComponent;
  let fixture: ComponentFixture<GenericListSidebarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [GenericListSidebarComponent]
    });
    fixture = TestBed.createComponent(GenericListSidebarComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`createNewBtnText has default value`, () => {
    expect(component.createNewBtnText).toEqual(`Create New`);
  });

  it(`allContents has default value`, () => {
    expect(component.allContents).toEqual([]);
  });

  it(`genListHeaders has default value`, () => {
    expect(component.genListHeaders).toEqual([`Name`, `Role`]);
  });

  it(`imageUrlKey has default value`, () => {
    expect(component.imageUrlKey).toEqual(`imageUrl`);
  });

  it(`dataDisplayKeys has default value`, () => {
    expect(component.dataDisplayKeys).toEqual([`displayText`, `userRoles`]);
  });

  it(`filterDataKeys has default value`, () => {
    expect(component.filterDataKeys).toEqual([`displayText`, `userRoles`]);
  });

  it(`selectedSessionIndex has default value`, () => {
    expect(component.selectedSessionIndex).toEqual(0);
  });

  it(`sortIndex has default value`, () => {
    expect(component.sortIndex).toEqual(0);
  });

  it(`sortOrder has default value`, () => {
    expect(component.sortOrder).toEqual(true);
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('updateSearchModel', () => {
    spyOn(component, 'updateSearchModel').and.callThrough();
    component.updateSearchModel('');
    expect(component.updateSearchModel).toHaveBeenCalled();
  });

  it('selectSidebarItem', () => {
    spyOn(component, 'selectSidebarItem').and.callThrough();
    component.selectSidebarItem('');
    expect(component.selectSidebarItem).toHaveBeenCalled();
  });

  // it('sort', () => {
  //   spyOn(component, 'sort').and.callThrough();
  //   component.sort('');
  //   expect(component.sort).toHaveBeenCalled();
  // });

  // it('sortAlphabateically', () => {
  //   spyOn(component, 'sortAlphabateically').and.callThrough();
  //   component.sortAlphabateically('','');
  //   component.sortOrder = true;
  //   expect(component.sortAlphabateically).toHaveBeenCalled();
  // });
});
