import { ToolTipRendererDirective } from './tool-tip-renderer.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { OverlayPositionBuilder, Overlay } from '@angular/cdk/overlay';

@Component({
    template: '<input customToolTip [showToolTip]="show">'
})
class TestToolTipRendererDirectiveComponent {
    show = true;
}

describe('ToolTipRendererDirective', () => {
    let component: TestToolTipRendererDirectiveComponent;
    let fixture: ComponentFixture<TestToolTipRendererDirectiveComponent>;
    let inputEl: DebugElement;
    const directive = new ToolTipRendererDirective(null, new OverlayPositionBuilder(null, null, null, null), null);

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestToolTipRendererDirectiveComponent, ToolTipRendererDirective],
            providers: [Overlay]
        });
        fixture = TestBed.createComponent(TestToolTipRendererDirectiveComponent);
        component = fixture.componentInstance;
        inputEl = fixture.debugElement.query(By.css('input'));
    });

    it('should create with show ToolTip true', () => {
        fixture.detectChanges();
        expect(directive).toBeTruthy();
    });

    it('should create with show ToolTip false', () => {
        component.show = false;
        fixture.detectChanges();
        expect(directive).toBeTruthy();
    });

    it('should call ngOnChanges on show', () => {
        spyOn(directive, 'ngOnChanges');
        directive.show();
        expect(directive.ngOnChanges).toHaveBeenCalled();
    });

    it('should call closeToolTip on hide', () => {
        spyOn(directive, 'closeToolTip');
        directive.hide();
        expect(directive.closeToolTip).toHaveBeenCalled();
    });
});
