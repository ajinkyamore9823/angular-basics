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

  // describe('ngOnChanges', () => {
  //   it('makes expected calls', () => {
  //     const simpleChangesStub: SimpleChanges = <any>{};
  //     spyOn(component, 'sort').and.callThrough();
  //     spyOn(component, 'selectSidebarItem').and.callThrough();
  //     component.ngOnChanges(simpleChangesStub);
  //     expect(component.sort).toHaveBeenCalled();
  //     expect(component.selectSidebarItem).toHaveBeenCalled();
  //   });
  // });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      spyOn(intercomServiceStub, 'getISub').and.callThrough();
      component.ngOnInit();
      expect(intercomServiceStub.getISub).toHaveBeenCalled();
    });
  });
});
