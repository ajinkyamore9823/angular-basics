import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { ConfigListingSidebarComponent } from './config-listing-sidebar.component';

describe('ConfigListingSidebarComponent', () => {
  let component: ConfigListingSidebarComponent;
  let fixture: ComponentFixture<ConfigListingSidebarComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ConfigListingSidebarComponent],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(ConfigListingSidebarComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`sortIndex has default value`, () => {
    expect(component.sortIndex).toEqual(0);
  });

  it(`sortOrder has default value`, () => {
    expect(component.sortOrder).toEqual(true);
  });

  it(`content has default value`, () => {
    expect(component.content).toEqual([]);
  });

  it(`paginatedContent has default value`, () => {
    expect(component.paginatedContent).toEqual([]);
  });

  it(`CURR_PAGE has default value`, () => {
    expect(component.CURR_PAGE).toEqual(1);
  });

  it(`PER_PAGE has default value`, () => {
    expect(component.PER_PAGE).toEqual(20);
  });

  it(`PAGES has default value`, () => {
    expect(component.PAGES).toEqual(1);
  });

  
  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('afterPageSelected', () => {
    spyOn(component, 'afterPageSelected').and.callThrough();
    component.afterPageSelected('');
    expect(component.afterPageSelected).toHaveBeenCalled();
  });

  it('selectSidebarItem', () => {
    spyOn(component, 'selectSidebarItem').and.callThrough();
    component.selectSidebarItem('');
    expect(component.selectSidebarItem).toHaveBeenCalled();
  });

  // it('afterSearch', () => {
  //   spyOn(component, 'afterSearch').and.callThrough();
  //   component.afterSearch();
  //   expect(component.afterSearch).toHaveBeenCalled();
  // });

  it('sort', () => {
    spyOn(component, 'sort').and.callThrough();
    component.sort('');
    expect(component.sort).toHaveBeenCalled();
  });

  it('sortAlphabateically', () => {
    spyOn(component, 'sortAlphabateically').and.callThrough();
    component.sortAlphabateically('','',true);
    expect(component.sortAlphabateically).toHaveBeenCalled();
  });

  // it('ngOnChanges', () => {
  //   spyOn(component, 'ngOnChanges').and.callThrough();
  //   component.ngOnChanges();
  //   expect(component.sort).toHaveBeenCalled();
  // });
});
