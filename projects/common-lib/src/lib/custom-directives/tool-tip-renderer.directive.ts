import { Directive, Input, TemplateRef, ElementRef, OnInit, HostListener, ComponentRef, OnDestroy, OnChanges } from '@angular/core';
import { Overlay, OverlayPositionBuilder, OverlayRef } from '@angular/cdk/overlay';
import { CustomToolTipComponent } from '../custom-tool-tip/custom-tool-tip.component';
import { ComponentPortal } from '@angular/cdk/portal';

@Directive({
  selector: '[customToolTip]'
})
export class ToolTipRendererDirective implements OnInit, OnDestroy, OnChanges {

        /**
         * This will be used to show tooltip or not
         * This can be used to show the tooltip conditionally
         */
    @Input() showToolTip = true;

    //    If this is specified then specified text will be showin in the tooltip
    @Input(`customToolTip`) text: string;

    //    If this is specified then specified template will be rendered in the tooltip
    @Input() contentTemplate: TemplateRef<any>;

    private overlayRef: OverlayRef;

    constructor(private overlay: Overlay,
                private overlayPositionBuilder: OverlayPositionBuilder,
                private elementRef: ElementRef) { }

    /**
     * Init life cycle event handler
     */
    ngOnInit() {
        const positionStrategy = this.overlayPositionBuilder
        .flexibleConnectedTo(this.elementRef)
        .withPositions([{
            originX: 'center',
            originY: 'bottom',
            overlayX: 'center',
            overlayY: 'top',
            offsetY: 5,
        }]);

        this.overlayRef = this.overlay.create({ positionStrategy });

    }

    ngOnChanges(): void {
        if (!this.showToolTip) {
            this.closeToolTip();
        } else {
            // attach the component if it has not already attached to the overlay
            if (this.overlayRef && !this.overlayRef.hasAttached()) {
            const tooltipRef: ComponentRef<CustomToolTipComponent> = this.overlayRef.attach(new ComponentPortal(CustomToolTipComponent));
            tooltipRef.instance.text = this.text;
            tooltipRef.instance.contentTemplate = this.contentTemplate;
            }
        }
    }

    /**
     * This method will be called whenever input focused in the Host element
     * i.e. where this directive is applied
     * This method will show the tooltip by instantiating the McToolTipComponent and attaching to the overlay
     */
    @HostListener('focus')
    show() {
        this.ngOnChanges();
    }

    /**
     * This method will be called when input blur of the host element
     * i.e. where this directive is applied
     * This method will close the tooltip by detaching the overlay from the view
     */
    @HostListener('blur')
    hide() {
        this.closeToolTip();
    }

    /**
     * Destroy lifecycle event handler
     * This method will make sure to close the tooltip
     * It will be needed in case when app is navigating to different page
     * and user is still seeing the tooltip; In that case we do not want to hang around the
     * tooltip after the page [on which tooltip visible] is destroyed
     * Example - While on My Machines page, select "QuickSearch" and while data is being loaded for QS,
     * mouse hover on a machine node; tooltip is visible; Having this method will ensure to close/dispose the tooltip
     */
    ngOnDestroy() {
        this.closeToolTip();
    }

    /**
     * This method will close the tooltip by detaching the component from the overlay
     */
    closeToolTip() {
        if (this.overlayRef) {
        this.overlayRef.detach();
        }
    }
}
