/* eslint-disable @angular-eslint/directive-selector */
import {
  ApplicationRef,
  ComponentFactoryResolver,
  ComponentRef,
  Directive,
  ElementRef,
  EmbeddedViewRef,
  HostListener,
  Injector,
  Input,
  OnDestroy,
} from '@angular/core';
import { KpitTooltipComponent } from './kpit-tooltip.component';
import { TooltipPosition, TooltipTheme } from './tooltip.enums';

@Directive({
  selector: '[tooltip]',
})
export class TooltipDirective implements OnDestroy {
  @Input() tooltip = '';
  @Input() position: TooltipPosition = TooltipPosition.DEFAULT;
  @Input() theme: TooltipTheme = TooltipTheme.LIGHT;
  @Input() showDelay = 0;
  @Input() hideDelay = 0;
  @Input() tooltipVisible: boolean = true;

  public componentRef: ComponentRef<any> | null = null;
  public showTimeout?: number;
  public hideTimeout?: number;
  public touchTimeout?: number;

  constructor(
    public elementRef: ElementRef,
    public appRef: ApplicationRef,
    public componentFactoryResolver: ComponentFactoryResolver,
    public injector: Injector,
  ) {}

  /**
   *
   * HostListener
   *  */

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.initializeTooltip();
  }

  /**
   *
   * HostListener
   *  */
  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.setHideTooltipTimeout();
  }

  /**
   *
   * HostListener
   *  */
  @HostListener('mousemove', ['$event'])
  onMouseMove($event: MouseEvent): void {
    if (
      this.componentRef !== null &&
      this.position === TooltipPosition.DYNAMIC
    ) {
      this.componentRef.instance.left = $event.clientX;
      this.componentRef.instance.top = $event.clientY;
      this.componentRef.instance.tooltip = this.tooltip;
      this.componentRef.instance.tooltipVisible = this.tooltipVisible;
    }
  }

  /**
   *
   * HostListener
   *  */
  @HostListener('touchstart', ['$event'])
  onTouchStart($event: TouchEvent): void {
    $event.preventDefault();
    window.clearTimeout(this.touchTimeout);
    this.touchTimeout = window.setTimeout(
      this.initializeTooltip.bind(this),
      500,
    );
  }

  /**
   *
   * HostListener
   *  */
  @HostListener('touchend')
  onTouchEnd(): void {
    window.clearTimeout(this.touchTimeout);
    this.setHideTooltipTimeout();
  }

  /**
   *
   * initializeTooltip
   *  */
  public initializeTooltip() {
    if (this.componentRef === null) {
      window.clearInterval(this.hideDelay);
      const componentFactory =
        this.componentFactoryResolver?.resolveComponentFactory(
          KpitTooltipComponent,
        );
      this.componentRef = componentFactory?.create(this.injector);

      this.appRef?.attachView(this.componentRef.hostView);
      // const [tooltipDOMElement] = (this.componentRef.hostView as EmbeddedViewRef<any>)?.rootNodes;
      const tooltipDOMElement = (
        this.componentRef?.hostView as EmbeddedViewRef<any>
      )?.rootNodes?.[0];

      this.setTooltipComponentProperties();
      if (tooltipDOMElement instanceof Node) {
        document?.body?.appendChild(tooltipDOMElement);
      }
      // document.body.appendChild(tooltipDOMElement);
      this.showTimeout = window?.setTimeout(
        this.showTooltip?.bind(this),
        this.showDelay,
      );
    }
  }

  /**
   *
   * set tooltip on component dependent on position
   *
   *  */
  public setTooltipComponentProperties(): void {
    if (this.componentRef && this.componentRef.instance) {
      this.componentRef.instance.tooltip = this.tooltip;
      this.componentRef.instance.position = this.position;
      this.componentRef.instance.theme = this.theme;
      this.componentRef.instance.tooltipVisible = this.tooltipVisible;

      const boundingRect =
        this.elementRef.nativeElement?.getBoundingClientRect();
      const { left, right, top, bottom } = boundingRect;

      switch (this.position) {
        case TooltipPosition.BELOW:
          this.componentRef.instance.left = Math.round(
            (right - left) / 2 + left,
          );
          this.componentRef.instance.top = Math.round(bottom);
          break;
        case TooltipPosition.ABOVE:
          this.componentRef.instance.left = Math.round(
            (right - left) / 2 + left,
          );
          this.componentRef.instance.top = Math.round(top);
          break;
        case TooltipPosition.RIGHT:
          this.componentRef.instance.left = Math.round(right);
          this.componentRef.instance.top = Math.round(top + (bottom - top) / 2);
          break;
        case TooltipPosition.LEFT:
          this.componentRef.instance.left = Math.round(left);
          this.componentRef.instance.top = Math.round(top + (bottom - top) / 2);
          break;
        default:
          break;
      }
    }
  }

  /**
   *
   * showTooltip
   *  */
  public showTooltip() {
    if (this.componentRef && this.componentRef.instance) {
      this.componentRef.instance.visible = true;
    }
  }

  /**
   *
   * setHideTooltipTimeout
   *  */
  public setHideTooltipTimeout() {
    this.hideTimeout = window.setTimeout(
      this.destroy.bind(this),
      this.hideDelay,
    );
  }

  /**
   *
   * ngOnDestroy
   *  */
  ngOnDestroy(): void {
    this.destroy();
  }

  /**
   *
   * destroy
   *  */
  destroy(): void {
    if (this.componentRef) {
      window.clearInterval(this.showTimeout);
      window.clearInterval(this.hideDelay);
      this.appRef?.detachView(this.componentRef.hostView);
      // this.componentRef.destroy();
      if (
        this.componentRef &&
        typeof this.componentRef.destroy === 'function'
      ) {
        this.componentRef?.destroy();
      }
      this.componentRef = null;
    }
  }
}
