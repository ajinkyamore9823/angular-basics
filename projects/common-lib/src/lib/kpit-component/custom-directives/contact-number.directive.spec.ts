import { ContactNumberDirective, maximumAllowedInputDirective } from './contact-number.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
    template: '<input type="text" ContactNumber maximumAllowedInput [maximumAllowedInputLength]=2>'
})
class TestContactNumberDirectiveComponent {
}

describe('ContactNumberDirective', () => {
    let component: TestContactNumberDirectiveComponent;
    let fixture: ComponentFixture<TestContactNumberDirectiveComponent>;
    let inputEl: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestContactNumberDirectiveComponent, ContactNumberDirective]
        });
        fixture = TestBed.createComponent(TestContactNumberDirectiveComponent);
        component = fixture.componentInstance;
        inputEl = fixture.debugElement.query(By.css('input'));
    });

    it('should return true for numbers', () => {
        const directive = new ContactNumberDirective();
        inputEl.triggerEventHandler('keypress', { key: '1' });
        fixture.detectChanges();
        expect(directive.onInput( { key: '1' })).toBeTruthy();
        expect(directive.onInput( { keyCode: 30 })).toBeTruthy();
        expect(directive.onInput( { keyCode: 43 })).toBeFalsy();
    });

    it('should return false for special characters', () => {
        const directive = new ContactNumberDirective();
        inputEl.triggerEventHandler('keypress', { which: 'A'.charCodeAt(0)});
        inputEl.triggerEventHandler('keypress', { keyCode: 46 });
        fixture.detectChanges();
        expect(directive.onInput({ keyCode: 46 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 33 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 60 })).toBeFalsy();
        expect(directive.onInput( { keyCode: 95 })).toBeFalsy();
    });
});




describe('maximumAllowedInputDirective', () => {
    let component: TestContactNumberDirectiveComponent;
    let fixture: ComponentFixture<TestContactNumberDirectiveComponent>;
    let inputEl: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestContactNumberDirectiveComponent, maximumAllowedInputDirective]
        });
        fixture = TestBed.createComponent(TestContactNumberDirectiveComponent);
        component = fixture.componentInstance;
        inputEl = fixture.debugElement.query(By.css('input'));
    });

    it('should return true for numbers keypress', () => {
        const directive = new maximumAllowedInputDirective();
        inputEl.triggerEventHandler('keypress', { key: '1', target:{value:'1'} });
        fixture.detectChanges();
        expect(directive.onInput( { key: '1', target:{value:'1'} })).toBeTruthy();
    });

    it('should return true for numbers paste', () => {
        const directive = new maximumAllowedInputDirective();
        inputEl.triggerEventHandler('paste', { key: '1', target:{value:'1'} });
        fixture.detectChanges();
        expect(directive.onPaste( { key: '1', target:{value:'1'} })).toBeTruthy();
    });

    it('should return false when input length is greater than or equal to maximum allowed length on keypress', () => {
        const directive = new maximumAllowedInputDirective();
        directive.maximumAllowedInputLength = 2;
        inputEl.triggerEventHandler('keypress', { key: '3', target: { value: '12' } });
        fixture.detectChanges();
        expect(directive.onInput({ key: '3', target: { value: '12' } })).toBeFalsy();
      });

});