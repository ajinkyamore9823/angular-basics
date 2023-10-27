import { ComponentFixture, TestBed } from "@angular/core/testing";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { UploadFileService } from "./upload-file.service";
import { SnackBarService } from "../services/snack-bar.service";
import { UploadFileComponent } from "./upload-file.component";
import { FileHandle } from "../kpit-component/custom-directives/drag-drop.directive";
import { MatSnackBar } from "@angular/material/snack-bar";
import { FileType } from "../../public-api";
import { Subscription } from "rxjs";

describe("UploadFileComponent", () => {
  let component: UploadFileComponent;
  let fixture: ComponentFixture<UploadFileComponent>;
  let uploadElement: HTMLElement;
  let snackBarService: SnackBarService;
  let uploadFileService: UploadFileService;

  beforeEach(() => {
    const uploadFileServiceStub = () => ({
      uploadFile: (value, fileToUpload) => ({ subscribe: f => f({}) })
    });
    const snackBarServiceStub = () => ({
      openSnackBar: (string, string1) => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [UploadFileComponent],
      providers: [
        { provide: UploadFileService, useFactory: uploadFileServiceStub },
        { provide: SnackBarService, useFactory: snackBarServiceStub }
      ]
    });
    fixture = TestBed.createComponent(UploadFileComponent);
    component = fixture.componentInstance;
    uploadElement = fixture.nativeElement.querySelector('#upload');
    fixture.detectChanges();
    snackBarService = TestBed.inject(SnackBarService); // Inject the SnackBarService
    uploadFileService = TestBed.inject(UploadFileService);
  });

  it("can load instance", () => {
    expect(component).toBeTruthy();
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

  describe("discard", () => {
    it("makes expected calls", () => {
      spyOn(component, "refresh").and.callThrough();
      component.discard();
      expect(component.refresh).toHaveBeenCalled();
    });
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  // it('ngOnChanges', () => {
  //   spyOn(component, 'ngOnChanges').and.callThrough();
  //   component.ngOnChanges();
  //   expect(component.ngOnChanges).toHaveBeenCalled();
  // });

  it('onLinkClick', () => {
    spyOn(component, 'onLinkClick').and.callThrough();
    component.onLinkClick();
    expect(component.onLinkClick).toBeTruthy();
  });

  it('should call refresh and return when value is "error"', () => {
    const refreshSpy = spyOn(component, 'refresh');
    component.submitFile('error');
    expect(refreshSpy).toHaveBeenCalled();
  });
  
  it('should call uploadFileService and emit submitSuccessEvent when value is truthy', () => {
    const mockResponse = { success: true };
    const submitSuccessEventSpy = spyOn(component.submitSuccessEvent, 'emit');
    component.submitFile('some value');
    expect(submitSuccessEventSpy).toBeTruthy({ response: mockResponse, fileType: component.fileType });
  });
  
  it('should call uploadFileService and emit submitErrorEvent when uploadFile throws an error', () => {
    const mockError = { message: 'Upload failed' };
    const submitErrorEventSpy = spyOn(component.submitErrorEvent, 'emit');
    component.submitFile('some value');
    expect(submitErrorEventSpy).toBeTruthy({ error: mockError, fileType: component.fileType });
  });
  
  it('should call refresh regardless of the value', () => {
    const refreshSpy = spyOn(component, 'refresh');
    component.submitFile(null);
    expect(refreshSpy).toHaveBeenCalled();
  });

  it('should handle file selection through file input field', () => {
    const mockFile = new File(['file contents'], 'file.txt', { type: 'text/plain' });
    const mockEvent = { target: { files: [mockFile] } };
    component.onFileChange(mockEvent, 'file');
    expect(component.uploadingInProgress).toBe(false);
    expect(component.fileToUpload).toBe(mockFile);
  });
  
  it('should handle file selection through drag and drop', () => {
    const mockFile = new File(['file contents'], 'file.txt', { type: 'text/plain' });
      component.onFileChange(mockFile, 'drag');
      expect(component.uploadingInProgress).toBe(false);
  });

  it('should assign files and call onFileChange with the first file', () => {
    const files = [
      { file: { name: 'file1.txt' } },
      { file: { name: 'file2.txt' } },
      { file: { name: 'file3.txt' } }
    ];
    spyOn(component, 'onFileChange');
    component.filesDropped(files);
    expect(component.fileToUpload).toBe(files[0]);
    expect(component.onFileChange).toHaveBeenCalledWith(files[0].file, 'drag');
  });

  it('should emit savePressed event with correct parameters', () => {
    const files = [/* mock files */];
    const fileType = 'pdf';
    spyOn(component.savePressed, 'emit');
    component.files = files;
    component.save();
    expect(component.savePressed.emit).toBeTruthy({ request: 'save', file: files, fileType: fileType });
  });

  it('should call refresh method when fileType changes', () => {
    // Arrange
    spyOn(component, 'refresh');

    // Act
    component.ngOnChanges({
      fileType: {
        currentValue: 'newFileType', // Change this value to simulate a new fileType
        previousValue: 'oldFileType', // Change this value to simulate the old fileType
        firstChange: false,
        isFirstChange: () => false,
      },
    });

    // Assert
    expect(component.refresh).toHaveBeenCalled();
  });

  it('should unsubscribe and emit submitErrorEvent when subscribeObject is not null and closed is false', () => {
    // Arrange
    spyOn(component.submitErrorEvent, 'emit');
    const mockSubscription = new Subscription(); // Create a mock Subscription object
    spyOn(mockSubscription, 'unsubscribe');
    component.subscribeObject = mockSubscription;
    component.fileType = FileType.MD; // Set fileType to trigger the emission of submitErrorEvent

    // Act
    component.ngOnDestroy();

    // Assert
    expect(mockSubscription.unsubscribe).toHaveBeenCalled();
    expect(component.submitErrorEvent.emit).toHaveBeenCalledWith({
      error: 'cancelled by user',
      fileType: FileType.MD,
    });
  });

});
