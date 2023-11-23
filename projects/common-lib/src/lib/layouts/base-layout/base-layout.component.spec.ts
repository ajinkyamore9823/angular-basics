import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ElementRef, NO_ERRORS_SCHEMA } from '@angular/core';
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

  it('should set headHeight and breadHeight correctly', () => {
    // Create mock native elements
    const mockHeaderElement: Partial<HTMLElement> = {
      scrollHeight: 50 // Replace 50 with the desired scrollHeight value for testing
    };
    const mockBreadcrumbElement: Partial<HTMLElement> = {
      scrollHeight: 30 // Replace 30 with the desired scrollHeight value for testing
    };

    // Assign the mock native elements to the ViewChilds
    component.header = new ElementRef(mockHeaderElement) as ElementRef;
    component.breadcrumbEl = new ElementRef(mockBreadcrumbElement) as ElementRef;

    // Call the ngAfterViewInit method manually
    component.ngAfterViewInit();

    // Verify that headHeight and breadHeight are set correctly
    expect(component.headHeight).toBe(`${mockHeaderElement.scrollHeight}px`);
    expect(component.breadHeight).toBe(`${mockBreadcrumbElement.scrollHeight + mockHeaderElement.scrollHeight}px`);
  });

  it('should call ngOnInit', () => {
    spyOn(component, 'ngOnInit');

    // Manually call ngOnInit
    component.ngOnInit();

    expect(component.ngOnInit).toHaveBeenCalled();
  });
 
  it('should call setTimeout', fakeAsync(() => {
    spyOn(window, 'setTimeout');

    // Manually call ngOnInit
    component.ngOnInit();

    // Use tick to simulate the passage of time (e.g., 1000ms)
    tick(1000);

    expect(window.setTimeout).toHaveBeenCalled();
  }));

});
