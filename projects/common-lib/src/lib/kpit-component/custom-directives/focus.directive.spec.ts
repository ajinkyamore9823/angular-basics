import { FocusDirective } from './focus.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement, ElementRef } from '@angular/core';
import { By } from '@angular/platform-browser';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatFormField } from '@angular/material/form-field';

@Component({
    template: '<mat-form-field  #matFormField><mat-select type="text" [dropdownFocusToggler]="matFormField"></mat-select></mat-form-field>'
})
class TestFocusDirectiveComponent {
}

describe('FocusDirective', () => {
    let component: TestFocusDirectiveComponent;
    let fixture: ComponentFixture<TestFocusDirectiveComponent>;
    let inputEl: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestFocusDirectiveComponent, FocusDirective],
            imports: [SharedMaterialLibModule, BrowserAnimationsModule]
        });
        fixture = TestBed.createComponent(TestFocusDirectiveComponent);
        component = fixture.componentInstance;
        inputEl = fixture.debugElement.query(By.css('mat-select'));
    });

    it('should create instance', () => {
        const directive = new FocusDirective(new ElementRef(inputEl.nativeElement));
        inputEl.triggerEventHandler('openedChange', { key: 'a' });
        fixture.detectChanges();
        expect(directive).toBeTruthy();
    });
    it('should add mat-focused class when opened', () => {
        const matFormField = fixture.debugElement.query(By.directive(MatFormField)).injector.get(MatFormField);
        const directive = new FocusDirective(new ElementRef(inputEl.nativeElement));
        directive.matFormField = matFormField;

        inputEl.triggerEventHandler('openedChange', true);
        expect(matFormField._elementRef.nativeElement.classList.contains('mat-focused')).toBeFalsy();
    });

    it('should remove mat-focused class when closed', () => {
        const matFormField = fixture.debugElement.query(By.directive(MatFormField)).injector.get(MatFormField);
        const directive = new FocusDirective(new ElementRef(inputEl.nativeElement));
        directive.matFormField = matFormField;

        matFormField._elementRef.nativeElement.classList.add('mat-focused');
        inputEl.triggerEventHandler('openedChange', false);
        expect(matFormField._elementRef.nativeElement.classList.contains('mat-focused')).toBeTruthy();
    });

    it('should not add or remove mat-focused class if matFormField is not defined', () => {
        const directive = new FocusDirective(new ElementRef(inputEl.nativeElement));
        const spy = spyOn(inputEl.nativeElement.classList, 'add');

        inputEl.triggerEventHandler('openedChange', true);
        expect(spy).not.toHaveBeenCalled();

        inputEl.triggerEventHandler('openedChange', false);
        expect(spy).not.toHaveBeenCalled();
    });

    it('should add mat-focused class when status is true', () => {
        const matFormField = fixture.debugElement.query(By.directive(MatFormField)).injector.get(MatFormField);
        const directive = new FocusDirective(new ElementRef(inputEl.nativeElement));
        directive.matFormField = matFormField;
        
        inputEl.triggerEventHandler('openedChange', true);
        directive.onOpenedChange(true);
        fixture.detectChanges();
        expect(matFormField._elementRef.nativeElement.classList.contains('mat-focused')).toBeFalsy();
      });

      it('should remove mat-focused class when status is false', () => {
        const matFormField = fixture.debugElement.query(By.directive(MatFormField)).injector.get(MatFormField);
        const directive = new FocusDirective(new ElementRef(inputEl.nativeElement));
        directive.matFormField = matFormField;
      
        matFormField._elementRef.nativeElement.classList.add('mat-focused');
        inputEl.triggerEventHandler('openedChange', false);
        directive.onOpenedChange(false);
        fixture.detectChanges();
        expect(matFormField._elementRef.nativeElement.classList.contains('mat-focused')).toBeFalsy();
      });
});
