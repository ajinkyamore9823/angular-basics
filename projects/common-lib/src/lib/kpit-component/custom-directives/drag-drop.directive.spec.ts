import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { DragDropDirective, FileHandle } from './drag-drop.directive';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  template: '<div appDrag (files)="onFilesDrop($event)"></div>'
})
class TestComponent {
  droppedFiles: FileHandle[];

  onFilesDrop(files: FileHandle[]) {
    this.droppedFiles = files;
  }
}

describe('DragDropDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let divEl: DebugElement;
  let directive: DragDropDirective;
  let sanitizer: DomSanitizer;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestComponent, DragDropDirective]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    divEl = fixture.debugElement.query(By.directive(DragDropDirective));
    directive = divEl.injector.get(DragDropDirective);
    sanitizer = TestBed.inject(DomSanitizer);
    fixture.detectChanges();
  });

  it('should create an instance', () => {
    expect(directive).toBeTruthy();
  });

  it('should handle dragover event', () => {
    const event = new Event('dragover');
    spyOn(event, 'preventDefault');
    spyOn(event, 'stopPropagation');

    directive.onDragOver(event as DragEvent);

    expect(event.preventDefault).toHaveBeenCalled();
    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should handle dragleave event', () => {
    const event = new Event('dragleave');
    spyOn(event, 'preventDefault');
    spyOn(event, 'stopPropagation');

    directive.onDragLeave(event as DragEvent);

    expect(event.preventDefault).toHaveBeenCalled();
    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should handle drop event with files', () => {
    const file = new File(['content'], 'LC-cummins-cert.pdf', { type: 'application/pdf' });
    const mockDataTransfer = {
      files: [file]
    };
    const event = {
      preventDefault: jasmine.createSpy('preventDefault'),
      stopPropagation: jasmine.createSpy('stopPropagation'),
      dataTransfer: mockDataTransfer
    } as unknown as DragEvent;

    spyOn(sanitizer, 'bypassSecurityTrustUrl').and.returnValue('safe_url');
    spyOn(directive.files, 'emit');

    directive.onDrop(event);

    expect(event.preventDefault).toHaveBeenCalled();
    expect(event.stopPropagation).toHaveBeenCalled();
    expect(sanitizer.bypassSecurityTrustUrl).toHaveBeenCalled();
    expect(directive.files.emit).toHaveBeenCalledWith([{
      file: jasmine.any(File),
      url: 'safe_url'
    }]);
  });

  it('should not emit files when no files are dropped', () => {
    const mockDataTransfer = {
      files: []
    };
    const event = {
      preventDefault: jasmine.createSpy('preventDefault'),
      stopPropagation: jasmine.createSpy('stopPropagation'),
      dataTransfer: mockDataTransfer
    } as unknown as DragEvent;

    spyOn(directive.files, 'emit');

    directive.onDrop(event);

    expect(directive.files.emit).not.toHaveBeenCalled();
  });

  it('should update component when files are dropped', () => {
    const file = new File(['content'], 'LC-cummins-cert.pdf', { type: 'application/pdf' });
    const mockDataTransfer = {
      files: [file]
    };
    const event = {
      preventDefault: jasmine.createSpy('preventDefault'),
      stopPropagation: jasmine.createSpy('stopPropagation'),
      dataTransfer: mockDataTransfer
    } as unknown as DragEvent;

    spyOn(sanitizer, 'bypassSecurityTrustUrl').and.returnValue('safe_url');

    directive.onDrop(event);
    fixture.detectChanges();

    expect(component.droppedFiles).toEqual([{
      file: jasmine.any(File),
      url: 'safe_url'
    }]);
  });

  it('should handle multiple file drops', () => {
    const file1 = new File(['content1'], 'file1.pdf', { type: 'application/pdf' });
    const file2 = new File(['content2'], 'file2.txt', { type: 'text/plain' });
    const mockDataTransfer = {
      files: [file1, file2]
    };
    const event = {
      preventDefault: jasmine.createSpy('preventDefault'),
      stopPropagation: jasmine.createSpy('stopPropagation'),
      dataTransfer: mockDataTransfer
    } as unknown as DragEvent;

    spyOn(sanitizer, 'bypassSecurityTrustUrl').and.returnValue('safe_url');
    spyOn(directive.files, 'emit');

    directive.onDrop(event);

    expect(directive.files.emit).toHaveBeenCalledWith([
      { file: jasmine.any(File), url: 'safe_url' },
      { file: jasmine.any(File), url: 'safe_url' }
    ]);
  });
});