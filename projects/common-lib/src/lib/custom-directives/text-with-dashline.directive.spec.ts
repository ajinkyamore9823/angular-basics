import { TextWithDashlineDirective } from './text-with-dashline.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
    template: '<input type="text" TextWithDashline>'
})
class TestTextWithDashlineDirectiveComponent {
}

describe('TextWithDashlineDirective', () => {
    let component: TestTextWithDashlineDirectiveComponent;
    let fixture: ComponentFixture<TestTextWithDashlineDirectiveComponent>;
    let inputEl: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestTextWithDashlineDirectiveComponent, TextWithDashlineDirective]
        });
        fixture = TestBed.createComponent(TestTextWithDashlineDirectiveComponent);
        component = fixture.componentInstance;
        inputEl = fixture.debugElement.query(By.css('input'));
    });

    it('should return true for alphabhet characters', () => {
        const directive = new TextWithDashlineDirective();
        inputEl.triggerEventHandler('keypress', { key: 'a' });
        fixture.detectChanges();
        expect(directive.onInput( { key: 'a' })).toBeTruthy();
        expect(directive.onInput( { keyCode: 45 })).toBeTruthy();
        expect(directive.onInput( { keyCode: 46 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 98 })).toBeTruthy();
        expect(directive.onInput( { keyCode: 123 })).toBeFalsy();
    });

    it('should return false for numbers', () => {
        const directive = new TextWithDashlineDirective();
        inputEl.triggerEventHandler('keypress', { key: '1' });
        fixture.detectChanges();
        expect(directive.onInput({ keyCode: 50 })).toBeFalsy();
    });

    it('should return true for numbers when allowNumbers is true', () => {
        const directive = new TextWithDashlineDirective();
        directive.allowNumbers = true;
        inputEl.triggerEventHandler('keypress', { key: '1' });
        fixture.detectChanges();
        expect(directive.onInput({ keyCode: 50 })).toBeTruthy();
    });

    it('should return true for alphabhet characters from which value', () => {
        const directive = new TextWithDashlineDirective();
        inputEl.triggerEventHandler('keypress', { which: 'A'.charCodeAt(0)});
        fixture.detectChanges();
        expect(directive.onInput( { key: 'a' })).toBeTruthy();
    });
});
