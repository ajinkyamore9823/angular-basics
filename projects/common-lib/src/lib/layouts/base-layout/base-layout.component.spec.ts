import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';
import { BaseLayoutComponent } from './base-layout.component';

describe('BaseLayoutComponent', () => {
  let component: BaseLayoutComponent;
  let fixture: ComponentFixture<BaseLayoutComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({
      setPersist: (string, headHeight) => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [BaseLayoutComponent],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(BaseLayoutComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`pageTitle has default value`, () => {
    expect(component.pageTitle).toEqual(`Page Title`);
  });

  it(`breadcrumb has default value`, () => {
    expect(component.breadcrumb).toEqual(
      `Page / Breadcrumb / Will / Go / Here`
    );
  });

  it(`hideNav has default value`, () => {
    expect(component.hideNav).toEqual(false);
  });

  it(`headHeight has default value`, () => {
    expect(component.headHeight).toEqual(`0px`);
  });

  it(`breadHeight has default value`, () => {
    expect(component.breadHeight).toEqual(`0px`);
  });

  it(`toolbarHeight has default value`, () => {
    expect(component.toolbarHeight).toEqual(`calc(100vh - 0px)`);
  });

  // describe('ngAfterViewInit', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     component.ngAfterViewInit();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //   });
  // });
});
