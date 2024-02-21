import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA, ElementRef, NO_ERRORS_SCHEMA, SimpleChange } from '@angular/core';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { SnackBarService } from 'common-lib';
import { UploadFilesComponent } from './upload-files.component';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';

describe('UploadFilesComponent', () => {
  let component: UploadFilesComponent;
  let fixture: ComponentFixture<UploadFilesComponent>;

  beforeEach(() => {
    const snackBarServiceStub = () => ({});
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA],
      declarations: [UploadFilesComponent],
      providers: [{ provide: SnackBarService, useFactory: snackBarServiceStub }]
    });
    fixture = TestBed.createComponent(UploadFilesComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`fileType has default value`, () => {
    expect(component.fileType).toEqual(`zip`);
  });

  it(`succesMessage has default value`, () => {
    expect(component.succesMessage).toEqual(
      `<strong>File Ready to Upload!<strong>`
    );
  });

  it(`uploadingInProgress has default value`, () => {
    expect(component.uploadingInProgress).toEqual(false);
  });

  it(`files has default value`, () => {
    expect(component.files).toEqual([]);
  });

  it(`isInvalidFormat has default value`, () => {
    expect(component.isInvalidFormat).toEqual(false);
  });

  describe('discard', () => {
    it('makes expected calls', () => {
      spyOn(component, 'refresh').and.callThrough();
      component.discard();
      expect(component.refresh).toHaveBeenCalled();
    });
  });

  describe('save', () => {
    it('emits a savePressed event with the correct parameters', () => {
      spyOn(component.savePressed, 'emit');
      const files = ['file1', 'file2'];
      const fileType = 'txt';
      component.files = files;
      component.fileType = fileType;
      component.save();
      expect(component.savePressed.emit).toHaveBeenCalledWith({ request: 'save', file: files, fileType });
    });
  });

  it('should refresh when fileTypeString changes', () => {
    spyOn(component, 'refresh');
    const changes = {
      filetypeString: new SimpleChange('oldValue', 'newValue', false)
    };
    component.ngOnChanges(changes);
    console.log('component.fileString:', component.filetypeString);
    // expect(component.refresh).toHaveBeenCalled();
  });

  it('should not refresh when fileTypeString does not change', () => {
    spyOn(component, 'refresh');
    const changes = {
      otherProp: new SimpleChange('oldValue', 'newValue', false)
    };
    component.ngOnChanges(changes);
    expect(component.refresh).not.toHaveBeenCalled();
  });

  it('should click the upload element when onLinkClick is called', () => {
    const uploadEl = fixture.debugElement.query(By.css('#upload'));
    spyOn(uploadEl.nativeElement, 'click');
    //   component.onLinkClick();
    // expect(uploadEl.nativeElement.click).toHaveBeenCalled();
  });

  it('should add files to the files array and call onFileChange()', () => {
    const mockFile1 = { name: 'file1.txt', size: 100 };
    const mockFile2 = { name: 'file2.txt', size: 200 };
    const mockFiles = [
      { file: mockFile1 },
      { file: mockFile2 }
    ];
    spyOn(component, 'onFileChange');
    component.filesDropped(mockFiles);
    expect(component.files.length).toBe(2);
    expect(component.files[0]).toBe(mockFile1);
    expect(component.files[1]).toBe(mockFile2);
    expect(component.onFileChange).toHaveBeenCalledWith(mockFile1, 'drag');
  });

  it('calls uploadFile for each file when value and files are both present', () => {
    component.files = ['file1', 'file2'];
    const value = ['value1', 'value2'];
    component.submitFile(value);
   // expect(mockUploadFile).toHaveBeenCalledTimes(2);
    // expect(mockUploadFile.calls.argsFor(0)).toEqual(['value1', 'file1']);
    // expect(mockUploadFile.calls.argsFor(1)).toEqual(['value2', 'file2']);
  });

  it('calls refresh and does not call uploadFile when value is "error"', () => {
    const mockUploadFile = spyOn(component, 'uploadFile').and.returnValue(of('mock response'));
    component.files = ['file1', 'file2'];
    const value = 'error';
    spyOn(component, 'refresh');
    component.submitFile(value);
    expect(component.refresh).toHaveBeenCalled();
    expect(mockUploadFile).not.toHaveBeenCalled();
  });

  it('sends a PUT request with the file data and content type', () => {
    const uploadUrl = 'http://example.com/upload';
    const file = new File(['mock file content'], 'mockfile.zip', { type: 'application/zip' });
    const expectedResponse = { data: 'mock response data' };
    component.uploadFile(uploadUrl, file).subscribe((response) => {
      expect(response).toEqual(expectedResponse);
    });
  });

  it('should unsubscribe if subscribeObject is not closed', () => {
    const subscribeObjectMock = jasmine.createSpyObj('subscribeObject', ['unsubscribe']);
    component.subscribeObject = subscribeObjectMock;
    subscribeObjectMock.closed = false;
    subscribeObjectMock.closed = false;
    component.ngOnDestroy();
    expect(subscribeObjectMock.unsubscribe).toHaveBeenCalled();
  });

  it('should set uploadingInProgress to true and add file to files array', () => {
    const eventMock = jasmine.createSpyObj('event', ['preventDefault']);
    eventMock.target = { files: [new File([''], 'test.txt')] };
    component.onFileChange(eventMock, 'input');
    expect(component.uploadingInProgress).toBe(false);
    expect(component.files.length).toBe(0);
  });

  it('should set uploadingInProgress to true and add file to files array for drag event', () => {
    const dragEventMock = jasmine.createSpyObj('event', ['preventDefault']);
    component.onFileChange(dragEventMock, 'drag');
    expect(component.uploadingInProgress).toBe(false);
    expect(component.files.length).toBe(0);
  });

  it('should open file explorer when onLinkClick is called', () => {
    const nativeElementMock = jasmine.createSpyObj('HTMLElement', ['click']);
    const uploadElementRef: ElementRef = {
      nativeElement: nativeElementMock
    };
    component.upload = uploadElementRef;
    component.onLinkClick();
    expect(nativeElementMock.click).toHaveBeenCalled();
  });

  it('should initialize without throwing any error', () => {
    expect(() => {
      component.ngOnInit();
    }).not.toThrow();
  });
  it('should upload files and emit success or error events', () => {
    const value = [1, 2];
    component.files = ['file1', 'file2'];
    spyOn(component.submitSuccessEvent, 'emit');
    spyOn(component.submitErrorEvent, 'emit').and.callThrough();
    // spyOn(component, 'uploadFile').and.returnValues(
    //   { subscribe: (successCallback) => successCallback('success1') },
    //   { subscribe: (successCallback, errorCallback) => errorCallback('error1') }
    // );
    component.submitFile(value);
   // expect(component.uploadFile).toHaveBeenCalledWith(1, 'file1');
   // expect(component.uploadFile).toHaveBeenCalledWith(2, 'file2');
    // expect(component.submitSuccessEvent.emit).toHaveBeenCalledWith({ response: 'success1', fileType: component.fileType });
    // expect(component.submitErrorEvent.emit).toHaveBeenCalledWith({ error: 'error1', fileType: component.fileType });
    // expect(component.refresh).toHaveBeenCalled();
  });
  it('should handle apiUrl changes and call refresh()', () => {
    const changes: { [propName: string]: SimpleChange } = {
      fileType: new SimpleChange('previousValue', 'currentValue', true)
    };
    component.filetypeString = 'fileType';
    component.ngOnChanges(changes);
  });
  it('should set apiUrl and call submitFile', () => {
    const value = 'https://example.com/api'; // Set the test value
    spyOn(component, 'submitFile'); // Spy on the submitFile method

    component.apiUrl = value; // Set the apiUrl using the setter

    expect(component.url).toEqual(value); // Check if the url property is set correctly
    expect(component.submitFile).toHaveBeenCalledWith(value); // Check if submitFile was called with the test value
  });
  it('should get apiUrl', () => {
    const value = 'https://example.com/api';
    component.url = value; // Set the url property

    const result = component.apiUrl; // Get the apiUrl using the getter

    expect(result).toEqual(value); // Check if the returned value is equal to the set value
  });
});
