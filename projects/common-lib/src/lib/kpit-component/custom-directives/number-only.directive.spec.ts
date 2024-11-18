import { NumberOnlyDirective } from './number-only.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
    template: '<input type="text" NumberOnly>'
})
class TestNumberOnlyDirectiveComponent {
}

describe('NumberOnlyDirective', () => {
    let component: TestNumberOnlyDirectiveComponent;
    let fixture: ComponentFixture<TestNumberOnlyDirectiveComponent>;
    let inputEl: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestNumberOnlyDirectiveComponent, NumberOnlyDirective]
        });
        fixture = TestBed.createComponent(TestNumberOnlyDirectiveComponent);
        component = fixture.componentInstance;
        inputEl = fixture.debugElement.query(By.css('input'));
    });

    it('should return true for numbers', () => {
        const directive = new NumberOnlyDirective();
        inputEl.triggerEventHandler('keypress', { key: '1' });
        fixture.detectChanges();
        expect(directive.onInput( { key: '1' })).toBeTruthy();
        expect(directive.onInput( { keyCode: 30 })).toBeTruthy();
        expect(directive.onInput( { keyCode: 50 })).toBeTruthy();
        expect(directive.onInput( { keyCode: 55 })).toBeTruthy();
    });

    it('should return false for characters ', () => {
        const directive = new NumberOnlyDirective();
        inputEl.triggerEventHandler('keypress', { which: 'A'.charCodeAt(0)});
        inputEl.triggerEventHandler('keypress', { keyCode: 46 });
        fixture.detectChanges();
        expect(directive.onInput({ keyCode: 46 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 33 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 60 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 32 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 68 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 95 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 98 })).toBeFalsy();
    });

    it('should return true when allowDot is true and charCode is 46', () => {
        const directive = new NumberOnlyDirective();
        directive.allowDot = true;
        expect(directive.onInput({ keyCode: 46 })).toBeTruthy();
      });
});
