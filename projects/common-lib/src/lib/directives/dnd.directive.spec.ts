import { TestBed, ComponentFixture } from '@angular/core/testing';
import { DndDirective } from './dnd.directive';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
  template: `<div libDnd (fileDropped)="onFileDropped($event)"></div>`
})
class TestComponent {
  onFileDropped(files: File[]) {}
}

describe('DndDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let dndDirective: DndDirective;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DndDirective, TestComponent]
    });
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    dndDirective = fixture.debugElement.query(By.directive(DndDirective)).injector.get(DndDirective);
  });

  it('should create an instance', () => {
    expect(dndDirective).toBeTruthy();
  });

  it('should add class "fileover" on dragover', () => {
    const dragoverEvent = createEvent('dragover');
    dndDirective.onDragOver(dragoverEvent);
    expect(dndDirective.fileOver).toBe(true);
  });

  it('should remove class "fileover" on dragleave', () => {
    dndDirective.fileOver = true;
    const dragleaveEvent = createEvent('dragleave');
    dndDirective.onDragLeave(dragleaveEvent);
    expect(dndDirective.fileOver).toBe(false);
  });

  it('should remove class "fileover" on drop', () => {
    dndDirective.fileOver = true;
    const dropEvent = createEvent('drop');
    Object.defineProperty(dropEvent, 'dataTransfer', {
      value: { files: [] }
    });
    dndDirective.ondrop(dropEvent);
    expect(dndDirective.fileOver).toBe(false);
  });

  it('should emit fileDropped event on drop with files', () => {
    const files = [new File([''], 'test.txt')];
    const dropEvent = createEvent('drop');
    Object.defineProperty(dropEvent, 'dataTransfer', {
      value: { files: files }
    });
    spyOn(dndDirective.fileDropped, 'emit');

    dndDirective.ondrop(dropEvent);

    expect(dndDirective.fileDropped.emit).toHaveBeenCalledWith(files);
  });

  it('should not emit fileDropped event on drop without files', () => {
    const dropEvent = createEvent('drop');
    Object.defineProperty(dropEvent, 'dataTransfer', {
      value: { files: [] }
    });
    spyOn(dndDirective.fileDropped, 'emit');

    dndDirective.ondrop(dropEvent);

    expect(dndDirective.fileDropped.emit).not.toHaveBeenCalled();
  });

  function createEvent(type: string) {
    const event = new Event(type, { bubbles: true });
    return event;
  }
});