import { TextWithSpecialCharDirective } from './text-with-special-char.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
    template: '<input type="text" TextWithSpecialChar>'
})
class TestTextWithSpecialCharDirectiveComponent {
}

describe('TextWithSpecialCharDirective', () => {
    let component: TestTextWithSpecialCharDirectiveComponent;
    let fixture: ComponentFixture<TestTextWithSpecialCharDirectiveComponent>;
    let inputEl: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestTextWithSpecialCharDirectiveComponent, TextWithSpecialCharDirective]
        });
        fixture = TestBed.createComponent(TestTextWithSpecialCharDirectiveComponent);
        component = fixture.componentInstance;
        inputEl = fixture.debugElement.query(By.css('input'));
    });

    it('should return true for alphabhet characters', () => {
        const directive = new TextWithSpecialCharDirective();
        inputEl.triggerEventHandler('keypress', { key: 'a' });
        fixture.detectChanges();
        expect(directive.onInput( { key: 'a' })).toBeTruthy();
        expect(directive.onInput( { keyCode: 98 })).toBeTruthy();
        expect(directive.onInput( { key: 123 })).toBeTruthy();
        expect(directive.onInput({ keyCode: 46 })).toBeTruthy();
    });

    it('should return false for numbers', () => {
        const directive = new TextWithSpecialCharDirective();
        inputEl.triggerEventHandler('keypress', { key: '1' });
        fixture.detectChanges();
        expect(directive.onInput({ keyCode: 50 })).toBeFalsy();
    });

    it('should return true for alphabhet characters from which value', () => {
        const directive = new TextWithSpecialCharDirective();
        inputEl.triggerEventHandler('keypress', { which: 'A'.charCodeAt(0)});
        fixture.detectChanges();
        expect(directive.onInput( { key: 'a' })).toBeTruthy();
    });
});
