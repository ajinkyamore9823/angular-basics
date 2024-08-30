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
    it('should return true when allowDashLine is true and dash line is entered', () => {
        const directive = new TextOnlyDirective();
        directive.allowDashLine = true;
        expect(directive.onInput({ keyCode: 45 })).toBeTruthy();
    });

    it('should return false when allowDashLine is false and dash line is entered', () => {
        const directive = new TextOnlyDirective();
        directive.allowDashLine = false;
        expect(directive.onInput({ keyCode: 45 })).toBeFalsy();
    });

    it('should return true when allowGermanCharacters is true and German character is entered', () => {
        const directive = new TextOnlyDirective();
        directive.allowGermanCharacters = true;
        expect(directive.onInput({ keyCode: 193 })).toBeTruthy();
    });

    it('should return false when allowGermanCharacters is true and multiplication or division symbol is entered', () => {
        const directive = new TextOnlyDirective();
        directive.allowGermanCharacters = true;
        expect(directive.onInput({ keyCode: 215 })).toBeFalsy();
        expect(directive.onInput({ keyCode: 247 })).toBeFalsy();
    });

    it('should return false when allowSpaces is false and space is entered', () => {
        const directive = new TextOnlyDirective();
        directive.allowSpaces = false;
        expect(directive.onInput({ keyCode: 32 })).toBeFalsy();
    });

    it('should return true when allowSpaces is true and space is entered', () => {
        const directive = new TextOnlyDirective();
        directive.allowSpaces = true;
        expect(directive.onInput({ keyCode: 32 })).toBeTruthy();
    });
});
