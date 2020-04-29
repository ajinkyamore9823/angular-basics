import { DragDropDirective } from './drag-drop.directive';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
    template: '<div appDrag></div>'
})
class TestDragDropDirectiveComponent {
}

describe('DragDropDirective', () => {
    let component: TestDragDropDirectiveComponent;
    let fixture: ComponentFixture<TestDragDropDirectiveComponent>;
    let inputEl: DebugElement;
    const directive = new DragDropDirective(null);

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TestDragDropDirectiveComponent, DragDropDirective]
        });
        fixture = TestBed.createComponent(TestDragDropDirectiveComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
        inputEl = fixture.debugElement.query(By.css('div'));
    });

    it('should create instance', () => {
        const event = new DragEvent('dragover', {});
        directive.onDragOver(event);
        directive.onDragLeave(event);
        expect(directive).toBeTruthy();
    });
});
