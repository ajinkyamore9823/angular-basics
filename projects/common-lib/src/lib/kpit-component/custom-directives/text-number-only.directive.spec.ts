import { TextNumberOnlyDirective } from './text-number-only.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
    template: '<input type="text" TextNumberOnly>'
})
class TestTextNumberOnlyDirectiveComponent {
}

describe('TextNumberOnlyDirective', () => {
    let component: TestTextNumberOnlyDirectiveComponent;
    let fixture: ComponentFixture<TestTextNumberOnlyDirectiveComponent>;
    let inputEl: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestTextNumberOnlyDirectiveComponent, TextNumberOnlyDirective]
        });
        fixture = TestBed.createComponent(TestTextNumberOnlyDirectiveComponent);
        component = fixture.componentInstance;
        inputEl = fixture.debugElement.query(By.css('input'));
    });

    it('should return true for numbers', () => {
        const directive = new TextNumberOnlyDirective();
        inputEl.triggerEventHandler('keypress', { key: '1' });
        fixture.detectChanges();
        expect(directive.onInput( { key: '1' })).toBeTruthy();
        expect(directive.onInput( { keyCode: 30 })).toBeTruthy();
        expect(directive.onInput( { keyCode: 32 })).toBeTruthy();
        expect(directive.onInput( { keyCode: 50 })).toBeTruthy();
        expect(directive.onInput( { keyCode: 55 })).toBeTruthy();
        expect(directive.onInput( { keyCode: 68 })).toBeTruthy();
        expect(directive.onInput( { keyCode: 98 })).toBeTruthy();
    });

    it('should return false for special characters', () => {
        const directive = new TextNumberOnlyDirective();
        inputEl.triggerEventHandler('keypress', { which: 'A'.charCodeAt(0)});
        inputEl.triggerEventHandler('keypress', { keyCode: 46 });
        fixture.detectChanges();
        expect(directive.onInput({ keyCode: 46 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 33 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 60 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 95 })).toBeFalsy();
    });

    it('should return false when allowSpaces is false and charCode is 32', () => {
        const directive = new TextNumberOnlyDirective();
        directive.allowSpaces = false;
        expect(directive.onInput({ keyCode: 32 })).toBeFalsy();
      });
});
