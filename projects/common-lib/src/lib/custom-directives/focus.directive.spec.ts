import { FocusDirective } from './focus.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement, ElementRef } from '@angular/core';
import { By } from '@angular/platform-browser';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatFormField } from '@angular/material';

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
});
