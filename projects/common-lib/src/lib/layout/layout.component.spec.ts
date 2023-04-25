import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { MediaMatcher } from '@angular/cdk/layout';
import { ResizedEvent } from 'angular-resize-event';
import { CryptoServiceService } from '../services/crypto-service.service';
import { LayoutComponent } from './layout.component';
import { addListener } from 'process';

xdescribe('LayoutComponent', () => {
  let component: LayoutComponent;
  let fixture: ComponentFixture<LayoutComponent>;

  beforeEach(() => {
    const changeDetectorRefStub = () => ({ detectChanges: () => ({}) });
    const mediaMatcherStub = () => ({ matchMedia: string => ({}) });
    const cryptoServiceServiceStub = () => ({
      decryptData: arg => ({ theme: {} })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [LayoutComponent],
      providers: [
        { provide: ChangeDetectorRef, useFactory: changeDetectorRefStub },
        { provide: MediaMatcher, useFactory: mediaMatcherStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub }
      ]
    });
    fixture = TestBed.createComponent(LayoutComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`sideNavEnable has default value`, () => {
    expect(component.sideNavEnable).toEqual(true);
  });

  it(`breadcrumbEnable has default value`, () => {
    expect(component.breadcrumbEnable).toEqual(true);
  });

  it(`breadcrumbPathEnable has default value`, () => {
    expect(component.breadcrumbPathEnable).toEqual(true);
  });

  describe('onResized', () => {
    it('makes expected calls', () => {
      const resizedEventStub: ResizedEvent = <any>{};
      spyOn(component, 'setToolbarCss').and.callThrough();
      component.onResized(resizedEventStub);
      expect(component.setToolbarCss).toHaveBeenCalled();
    });
  });

  describe('toggleSidebar', () => {
    it('makes expected calls', () => {
      spyOn(component, 'expand').and.callThrough();
      component.toggleSidebar();
      expect(component.expand).toHaveBeenCalled();
    });
  });
});
