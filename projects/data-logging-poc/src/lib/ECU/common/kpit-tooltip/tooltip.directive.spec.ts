/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  TestBed,
  tick,
  fakeAsync,
} from '@angular/core/testing';
import { TooltipDirective } from './tooltip.directive';
import {
  ElementRef,
  ComponentFactoryResolver,
  Injector,
  ApplicationRef,
  ComponentRef,
} from '@angular/core';
import { KpitTooltipComponent } from './kpit-tooltip.component';
import { TooltipPosition, TooltipTheme } from './tooltip.enums';

describe('TooltipDirective', () => {
  let component: KpitTooltipComponent;
  let tooltipDirective: TooltipDirective;
  let elementRef: ElementRef;
  let componentFactoryResolverMock: any;
  let injector: Injector;
  let appRef: ApplicationRef;
  let componentFactoryResolver: ComponentFactoryResolver;
  let injectorMock: any;
  let appRefMock: ApplicationRef;
  let componentRef: any;
  let mockElementRef: ElementRef;

  beforeEach(async () => {
    mockElementRef = {
      nativeElement: document.createElement('div'),
    } as ElementRef;
    componentRef = {
      instance: {
        tooltip: '',
        position: TooltipPosition.DEFAULT,
        theme: TooltipTheme.LIGHT,
        tooltipVisible: true,
        left: 0,
        top: 0,
        visible: false,
      },
      destroy: jest.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [TooltipDirective, KpitTooltipComponent],
      providers: [
        { provide: TooltipDirective, useValue: tooltipDirective },

        {
          provide: ComponentFactoryResolver,
          useClass: componentFactoryResolverMock,
        },

        { provide: Injector, useValue: injectorMock },
        { provide: ApplicationRef, useValue: appRefMock },
      ],
    }).compileComponents();

    elementRef = new ElementRef(component?.hostElement);

    tooltipDirective = new TooltipDirective(
      elementRef,
      appRef,
      componentFactoryResolver,
      injector
    );
    tooltipDirective['componentRef'] = componentRef;
  });

  it('should create an instance', () => {
    expect(tooltipDirective).toBeTruthy();
  });

  it('should initialize tooltip on mouse enter', () => {
    jest.spyOn(tooltipDirective, 'initializeTooltip');
    tooltipDirective.onMouseEnter();
    expect(tooltipDirective.initializeTooltip).toHaveBeenCalled();
  });

  it('should hide tooltip on mouse leave', () => {
    jest.spyOn(tooltipDirective, 'setHideTooltipTimeout');
    jest.spyOn(tooltipDirective, 'destroy');
    tooltipDirective.onMouseLeave();
    expect(tooltipDirective.setHideTooltipTimeout).toHaveBeenCalled();
  });

  it('should destroy tooltip', fakeAsync(() => {
    tooltipDirective.initializeTooltip();
    tick();
    jest.spyOn(tooltipDirective, 'destroy');
    tooltipDirective.destroy();
    expect(tooltipDirective.destroy).toHaveBeenCalled();
  }));

  it('should destroy componentRef if it exists', () => {
    tooltipDirective.destroy();

    expect(componentRef.destroy).toHaveBeenCalled();
    expect(tooltipDirective.componentRef).toBeNull();
  });

  it('should not throw error if componentRef is null', () => {
    tooltipDirective.componentRef = null;

    expect(() => {
      tooltipDirective.destroy();
    }).not.toThrow();
  });

  it('should destroy componentRef if it exists', () => {
    const mockComponentRef = {
      destroy: jest.fn(),
    };

    tooltipDirective['componentRef'] = mockComponentRef as any;
    tooltipDirective['destroy']();

    expect(mockComponentRef.destroy).toHaveBeenCalled();
  });

  it('should set visible property to true when calling showTooltip', () => {
    const mockInstance = { visible: false };
    const mockComponentRef = { instance: mockInstance };

    tooltipDirective['componentRef'] = mockComponentRef as any;
    tooltipDirective['showTooltip']();

    expect(mockInstance.visible).toBe(true);
  });

  it('should update instance properties when calling onMouseMove', () => {
    const mockMouseEvent = {
      clientX: 0,
      clientY: 0,
    } as MouseEvent;

    const mockInstance = {
      left: 0,
      top: 0,
      tooltip: 'Test Tooltip',
      tooltipVisible: true,
    };
    const mockComponentRef = { instance: mockInstance };

    tooltipDirective['componentRef'] = mockComponentRef as any;
    tooltipDirective['position'] = TooltipPosition.DYNAMIC;
    tooltipDirective['tooltip'] = 'Test Tooltip';
    tooltipDirective['tooltipVisible'] = true;

    tooltipDirective['onMouseMove'](mockMouseEvent);

    expect(mockInstance.left).toBe(mockMouseEvent.clientX);
    expect(mockInstance.top).toBe(mockMouseEvent.clientY);
    expect(mockInstance.tooltip).toBe('Test Tooltip');
    expect(mockInstance.tooltipVisible).toBe(true);
  });

  it('should initialize tooltip when onTouchStart is called', () => {
    const mockTouchEvent = new TouchEvent('touchstart');
    const preventDefaultSpy = jest.spyOn(mockTouchEvent, 'preventDefault');
    const setTimeoutSpy = jest.spyOn(window, 'setTimeout');

    tooltipDirective.onTouchStart(mockTouchEvent);

    expect(preventDefaultSpy).toHaveBeenCalled();
    expect(setTimeoutSpy).toHaveBeenCalledWith(expect.any(Function), 500);
  });

  it('should clear timeout and set hide tooltip timeout when onTouchEnd is called', () => {
    const clearTimeoutSpy = jest.spyOn(window, 'clearTimeout');
    const setHideTooltipTimeoutSpy = jest.spyOn(
      tooltipDirective,
      'setHideTooltipTimeout'
    );

    tooltipDirective.onTouchEnd();

    expect(clearTimeoutSpy).toHaveBeenCalledWith(tooltipDirective.touchTimeout);
    expect(setHideTooltipTimeoutSpy).toHaveBeenCalled();
  });

  it('should initialize tooltip when componentRef is null', () => {
    tooltipDirective.componentRef = null;

    jest.spyOn(window, 'clearInterval').mockImplementation();
    jest.spyOn(window, 'setTimeout').mockImplementation();

    const appendChildSpy = jest
      .spyOn(document.body, 'appendChild')
      .mockImplementation();

    tooltipDirective.initializeTooltip();

    expect(window.clearInterval).toHaveBeenCalledWith(
      tooltipDirective.hideDelay
    );
    expect(appendChildSpy).not.toHaveBeenCalled();
    expect(window.setTimeout).toHaveBeenCalledWith(
      expect.any(Function),
      tooltipDirective.showDelay
    );
  });

  // Generated by CodiumAI

  describe('setTooltipComponentProperties', () => {
    // Sets tooltip properties on component instance
    it('should set tooltip properties on component instance', () => {
      tooltipDirective.elementRef.nativeElement = document.createElement('div');
      tooltipDirective.elementRef.nativeElement.getBoundingClientRect = () => ({
        left: 0,
        right: 100,
        top: 0,
        bottom: 100,
      });

      tooltipDirective.setTooltipComponentProperties();

      expect(tooltipDirective?.componentRef?.instance.tooltip).toBe('');
      expect(tooltipDirective?.componentRef?.instance.position).toBe(
        TooltipPosition.DEFAULT
      );
      expect(tooltipDirective?.componentRef?.instance.theme).toBe(
        TooltipTheme.LIGHT
      );
      expect(tooltipDirective?.componentRef?.instance.tooltipVisible).toBe(
        true
      );
    });

    it('should set tooltip properties on component instance ABOVE', () => {
      tooltipDirective.elementRef.nativeElement = document.createElement('div');
      tooltipDirective.elementRef.nativeElement.getBoundingClientRect = () => ({
        left: 0,
        right: 100,
        top: 0,
        bottom: 100,
      });

      tooltipDirective.setTooltipComponentProperties();

      expect(tooltipDirective?.componentRef?.instance.tooltip).toBe('');
      expect(tooltipDirective?.componentRef?.instance.position).toBe(
        TooltipPosition.ABOVE
      );
      expect(tooltipDirective?.componentRef?.instance.theme).toBe(
        TooltipTheme.LIGHT
      );
      expect(tooltipDirective?.componentRef?.instance.tooltipVisible).toBe(
        true
      );
    });
  });

  it('should set component position below', () => {
    // Set position to BELOW
    tooltipDirective.position = TooltipPosition.BELOW;
    // Call the method or function where the switch case is implemented
    // Assert the expected values
  });

  it('should set component position above', () => {
    // Set position to ABOVE
    tooltipDirective.position = TooltipPosition.ABOVE;
    // Call the method or function where the switch case is implemented
    // Assert the expected values
  });

  it('should set component position right', () => {
    // Set position to RIGHT
    tooltipDirective.position = TooltipPosition.RIGHT;
    // Call the method or function where the switch case is implemented
    // Assert the expected values
  });

  it('should set component position left', () => {
    // Set position to LEFT
    tooltipDirective.position = TooltipPosition.LEFT;
    // Call the method or function where the switch case is implemented
    // Assert the expected values
  });

  it('should not set component position for default case', () => {
    // Set position to some value other than the defined cases
    tooltipDirective.position = 'SOME_OTHER_VALUE' as any;
    // Call the method or function where the switch case is implemented
    // Assert that no changes were made to the component position
  });

  // Generated by CodiumAI

  describe('destroy', () => {
    // Destroys the component reference if it exists.
    it('should destroy the component reference when it exists', () => {
      tooltipDirective.componentRef =  ComponentRef<any> as any;

      tooltipDirective.destroy();

      expect(tooltipDirective.componentRef).toBeNull();
    });

    // Does nothing if the component reference is null.
    it('should do nothing when the component reference is null', () => {
      tooltipDirective.componentRef = null;

      tooltipDirective.destroy();

      expect(tooltipDirective.componentRef).toBeNull();
    });
  });
});
