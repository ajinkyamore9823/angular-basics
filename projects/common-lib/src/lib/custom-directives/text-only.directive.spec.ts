import { TextOnlyDirective } from './text-only.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
    template: '<input type="text" TextOnly>'
})
class TestTextOnlyDirectiveComponent {
}

describe('TextOnlyDirective', () => {
    let component: TestTextOnlyDirectiveComponent;
    let fixture: ComponentFixture<TestTextOnlyDirectiveComponent>;
    let inputEl: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestTextOnlyDirectiveComponent, TextOnlyDirective]
        });
        fixture = TestBed.createComponent(TestTextOnlyDirectiveComponent);
        component = fixture.componentInstance;
        inputEl = fixture.debugElement.query(By.css('input'));
    });

    it('should return true for alphabhet characters', () => {
        const directive = new TextOnlyDirective();
        inputEl.triggerEventHandler('keypress', { key: 'a' });
        fixture.detectChanges();
        expect(directive.onInput( { key: 'a' })).toBeTruthy();
        expect(directive.onInput( { keyCode: 98 })).toBeTruthy();
        expect(directive.onInput( { key: 123 })).toBeTruthy();
    });

    it('should return false for special characters', () => {
        const directive = new TextOnlyDirective();
        inputEl.triggerEventHandler('keypress', { keyCode: 46 });
        fixture.detectChanges();
        expect(directive.onInput({ keyCode: 46 })).toBeFalsy();
    });

    it('should return true for alphabhet characters from which value', () => {
        const directive = new TextOnlyDirective();
        inputEl.triggerEventHandler('keypress', { which: 'A'.charCodeAt(0)});
        fixture.detectChanges();
        expect(directive.onInput( { key: 'a' })).toBeTruthy();
    });
});
