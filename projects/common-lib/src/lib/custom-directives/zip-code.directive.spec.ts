import { ZipCodeDirective } from './zip-code.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
    template: '<input type="text" ZipCode>'
})
class TestZipCodeDirectiveComponent {
}

describe('ZipCodeDirective', () => {
    let component: TestZipCodeDirectiveComponent;
    let fixture: ComponentFixture<TestZipCodeDirectiveComponent>;
    let inputEl: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestZipCodeDirectiveComponent, ZipCodeDirective]
        });
        fixture = TestBed.createComponent(TestZipCodeDirectiveComponent);
        component = fixture.componentInstance;
        inputEl = fixture.debugElement.query(By.css('input'));
    });

    it('should return true for alphabhet characters', () => {
        const directive = new ZipCodeDirective();
        inputEl.triggerEventHandler('keypress', { key: 'a' });
        fixture.detectChanges();
        expect(directive.onInput( { key: 'a' })).toBeTruthy();
        expect(directive.onInput( { keyCode: 98 })).toBeTruthy();
        expect(directive.onInput( { key: 123 })).toBeTruthy();
    });

    it('should return false for special characters', () => {
        const directive = new ZipCodeDirective();
        inputEl.triggerEventHandler('keypress', { keyCode: 46 });
        fixture.detectChanges();
        expect(directive.onInput({ keyCode: 46 })).toBeFalsy();
    });

    it('should return true for alphabhet characters from which value', () => {
        const directive = new ZipCodeDirective();
        inputEl.triggerEventHandler('keypress', { which: 'A'.charCodeAt(0)});
        fixture.detectChanges();
        expect(directive.onInput( { key: 'a' })).toBeTruthy();
    });
});
