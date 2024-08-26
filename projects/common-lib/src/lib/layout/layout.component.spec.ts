import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { MediaMatcher } from '@angular/cdk/layout';
import { ResizedEvent } from 'angular-resize-event';
import { CryptoServiceService } from '../services/crypto-service.service';
import { LayoutComponent } from './layout.component';
import { navItems, topMenuItems } from './side-menu-items';

describe('LayoutComponent', () => {
  let component: LayoutComponent;
  let fixture: ComponentFixture<LayoutComponent>;
  let changeDetectorRefSpy: jasmine.SpyObj<ChangeDetectorRef>;
  let mediaMatcherSpy: jasmine.SpyObj<MediaMatcher>;
  let cryptoServiceSpy: jasmine.SpyObj<CryptoServiceService>;
  let mockMediaQueryList: any;

  beforeEach(() => {
    changeDetectorRefSpy = jasmine.createSpyObj('ChangeDetectorRef', ['detectChanges']);
    mediaMatcherSpy = jasmine.createSpyObj('MediaMatcher', ['matchMedia']);
    cryptoServiceSpy = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    mockMediaQueryList = {
      matches: false,
      addListener: jasmine.createSpy('addListener'),
      removeListener: jasmine.createSpy('removeListener')
    };

    mediaMatcherSpy.matchMedia.and.returnValue(mockMediaQueryList);

    cryptoServiceSpy.decryptData.and.returnValue({ theme: 'light' });

    TestBed.configureTestingModule({
      declarations: [LayoutComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: ChangeDetectorRef, useValue: changeDetectorRefSpy },
        { provide: MediaMatcher, useValue: mediaMatcherSpy },
        { provide: CryptoServiceService, useValue: cryptoServiceSpy }
      ]
    });

    fixture = TestBed.createComponent(LayoutComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('sideNavEnable has default value', () => {
    expect(component.sideNavEnable).toEqual(true);
  });

  it('breadcrumbEnable has default value', () => {
    expect(component.breadcrumbEnable).toEqual(true);
  });

  it('breadcrumbPathEnable has default value', () => {
    expect(component.breadcrumbPathEnable).toEqual(true);
  });

  describe('ngOnInit', () => {
    it('initializes navItems and topMenuItems', () => {
      component.ngOnInit();
      expect(component.navItems).toEqual(navItems);
      expect(component.topMenuItems).toEqual(topMenuItems);
    });

    it('handles mobile query', () => {
      mockMediaQueryList.matches = true;
      component.ngOnInit();
      expect(component.isExpanded).toBe(true);
      expect(component.sideNavEnable).toBe(false);
      expect(component.navItems[2].disabled).toBe(true);
      expect(component.navItems[3].disabled).toBe(true);
    });

    it('handles desktop query', () => {
      mockMediaQueryList.matches = false;
      component.ngOnInit();
      expect(component.isExpanded).toBe(false);
    });
  });

  describe('ngOnDestroy', () => {
    it('removes listener', () => {
      component.ngOnDestroy();
      expect(mockMediaQueryList.removeListener).toHaveBeenCalled();
    });
  });

  describe('clickEvent', () => {
    it('emits clickTopMenuButton event', () => {
      spyOn(component.clickTopMenuButton, 'emit');
      component.clickEvent('test-id');
      expect(component.clickTopMenuButton.emit).toHaveBeenCalledWith('test-id');
    });
  });

  describe('expand', () => {
    it('toggles sideNavEnable for mobile', () => {
      mockMediaQueryList.matches = true;
      component.sideNavEnable = true;
      component.expand();
      expect(component.sideNavEnable).toBe(false);
    });

    it('toggles isExpanded for desktop', () => {
      mockMediaQueryList.matches = false;
      component.isExpanded = false;
      component.expand();
      expect(component.isExpanded).toBe(true);
    });

    it('dispatches resize event', () => {
      spyOn(window, 'dispatchEvent');
      component.expand();
      expect(window.dispatchEvent).toHaveBeenCalledWith(jasmine.any(Event));
    });
  });

  describe('toggleSidebar', () => {
    it('calls expand for mobile', () => {
      mockMediaQueryList.matches = true;
      spyOn(component, 'expand');
      component.toggleSidebar();
      expect(component.expand).toHaveBeenCalled();
    });

    it('does not call expand for desktop', () => {
      mockMediaQueryList.matches = false;
      spyOn(component, 'expand');
      component.toggleSidebar();
      expect(component.expand).not.toHaveBeenCalled();
    });
  });

  describe('setToolbarCss', () => {
    it('sets toolbarLeft and toolbarWidth', () => {
      spyOn(document, 'getElementById').and.returnValues(
        { offsetWidth: 300 } as unknown as HTMLElement,
        { offsetWidth: 200 } as unknown as HTMLElement
      );
      component.setToolbarCss();
      expect(component.toolbarLeft).toBe(200);
      expect(component.toolbarWidth).toBe('300px');
    });

    it('handles missing breadcrumb element', () => {
      spyOn(document, 'getElementById').and.returnValues(
        null,
        { offsetWidth: 200 } as unknown as HTMLElement
      );
      component.setToolbarCss();
      expect(component.toolbarLeft).toBe(200);
      expect(component.toolbarWidth).toBe('calc(100% - 200px)');
    });
  });

  describe('onResized', () => {
    it('calls setToolbarCss', () => {
      spyOn(component, 'setToolbarCss');
      const mockEvent = {} as ResizedEvent;
      component.onResized(mockEvent);
      expect(component.setToolbarCss).toHaveBeenCalled();
    });
  });
});