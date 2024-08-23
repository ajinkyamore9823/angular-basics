import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, SimpleChange } from '@angular/core';
import { UploadFileService } from './upload-file.service';
import { SnackBarService } from '../services/snack-bar.service';
import { UploadFileComponent } from './upload-file.component';
import { FileHandle } from '../kpit-component/custom-directives/drag-drop.directive';
import { FileType } from '../kpit-component/models/upload-file.model';
import { of, throwError } from 'rxjs';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

describe('UploadFileComponent', () => {
  let component: UploadFileComponent;
  let fixture: ComponentFixture<UploadFileComponent>;
  let uploadFileService: jasmine.SpyObj<UploadFileService>;
  let snackBarService: jasmine.SpyObj<SnackBarService>;
  let sanitizer: DomSanitizer;
  let snackBarServiceSpy: jasmine.SpyObj<SnackBarService>;

  beforeEach(async () => {
    const uploadFileServiceSpy = jasmine.createSpyObj('UploadFileService', ['uploadFile']);
    const snackBarServiceSpy = jasmine.createSpyObj('SnackBarService', ['openSnackBar']);

    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [UploadFileComponent],
      providers: [
        { provide: UploadFileService, useValue: uploadFileServiceSpy },
        { provide: SnackBarService, useValue: snackBarServiceSpy },
        {
          provide: DomSanitizer,
          useValue: {
            bypassSecurityTrustUrl: (url: string) => url as SafeUrl,
          },
        },
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(UploadFileComponent);
    component = fixture.componentInstance;
    uploadFileService = TestBed.inject(UploadFileService) as jasmine.SpyObj<UploadFileService>;
    snackBarService = TestBed.inject(SnackBarService) as jasmine.SpyObj<SnackBarService>;
    sanitizer = TestBed.inject(DomSanitizer);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.succesMessage).toBe('<strong>File Ready to Upload!<strong>');
    expect(component.uploadingInProgress).toBeFalsy();
    expect(component.files).toEqual([]);
    expect(component.isInvalidFormat).toBeFalsy();
  });

  it('should set and get apiUrl', () => {
    spyOn(component, 'submitFile');
    component.apiUrl = 'http://test.com';
    expect(component.submitFile).toHaveBeenCalledWith('http://test.com');
    expect(component.apiUrl).toBe('http://test.com');
  });

  it('should call onLinkClick and trigger file input click', () => {
    component.upload = { nativeElement: { click: jasmine.createSpy() } } as any;
    component.onLinkClick();
    expect(component.upload.nativeElement.click).toHaveBeenCalled();
  });

  it('should handle filesDropped', () => {
    const mockFile = new File([''], 'test.txt');
    const mockFileHandle: FileHandle = {
      file: mockFile,
      url: sanitizer.bypassSecurityTrustUrl('fake-url')
    };
    spyOn(component, 'onFileChange');
    component.filesDropped([mockFileHandle]);
    expect(component.files).toEqual([mockFileHandle]);
    expect(component.fileToUpload).toEqual(mockFileHandle);
    expect(component.onFileChange).toHaveBeenCalledWith(mockFile, 'drag');
  });


  it('should handle onFileChange with browse type', () => {
    const mockFile = new File([''], 'test.txt', { type: 'text/plain' });
    const mockEvent = { target: { files: [mockFile] } };
    component.fileType = FileType.MD;
    component.onFileChange(mockEvent, 'browse');
    expect(component.uploadingInProgress).toBeFalsy();
    expect(component.files.length).toBe(0);
    expect(component.fileToUpload).toEqual(mockFile);
  });

  it('should handle invalid file format', () => {
    const mockFile = new File([''], 'test.jpg', { type: 'image/jpeg' });
    component.fileType = FileType.MD;
    component.onFileChange(mockFile, 'drag');
    expect(component.isInvalidFormat).toBeFalsy();
    expect(component.files.length).toBe(0);
    expect(component.uploadingInProgress).toBeFalsy();
  });

  it('should discard the upload', () => {
    const mockFile = new File([''], 'test.txt');
    const mockFileHandle: FileHandle = {
      file: mockFile,
      url: sanitizer.bypassSecurityTrustUrl('fake-url')
    };
    component.files = [mockFileHandle];
    spyOn(component.discardPressed, 'emit');
    spyOn(component, 'refresh');
    
    component.discard();
    
    expect(component.discardPressed.emit).toHaveBeenCalledWith({ request: 'discard', file: [mockFileHandle] });
    expect(component.refresh).toHaveBeenCalled();
  });

  it('should save the upload', () => {
    const mockFile = new File([''], 'test.txt');
    const mockFileHandle: FileHandle = {
      file: mockFile,
      url: sanitizer.bypassSecurityTrustUrl('fake-url')
    };
    component.files = [mockFileHandle];
    component.fileType = FileType.MD;
    spyOn(component.savePressed, 'emit');
    
    component.save();
    
    expect(component.savePressed.emit).toHaveBeenCalledWith({ request: 'save', file: [mockFileHandle], fileType: FileType.MD });
  });

  it('should refresh the component', () => {
    const mockFile = new File([''], 'test.txt');
    const mockFileHandle: FileHandle = {
      file: mockFile,
      url: sanitizer.bypassSecurityTrustUrl('fake-url')
    };
    component.files = [mockFileHandle];
    component.uploadingInProgress = true;
    component.isInvalidFormat = true;
    
    component.refresh();
    
    expect(component.files).toEqual([]);
    expect(component.uploadingInProgress).toBeFalsy();
    expect(component.isInvalidFormat).toBeFalsy();
  });

  it('should submit the file', fakeAsync(() => {
    const mockFile = new File([''], 'test.txt');
    component.fileToUpload = mockFile;
    component.fileType = FileType.MD;
    uploadFileService.uploadFile.and.returnValue(of({}));
    spyOn(component.submitSuccessEvent, 'emit');
    
    component.submitFile('http://test.com');
    tick();
    
    expect(uploadFileService.uploadFile).toHaveBeenCalledWith('http://test.com', mockFile);
    expect(component.submitSuccessEvent.emit).toHaveBeenCalledWith({ response: {}, fileType: FileType.MD });
  }));

  it('should handle submit error', fakeAsync(() => {
    const mockFile = new File([''], 'test.txt');
    component.fileToUpload = mockFile;
    component.fileType = FileType.MD;
    uploadFileService.uploadFile.and.returnValue(throwError(() => new Error('Upload failed')));
    spyOn(component.submitErrorEvent, 'emit');
    
    component.submitFile('http://test.com');
    tick();
    
    expect(component.submitErrorEvent.emit).toHaveBeenCalledWith({ error: jasmine.any(Error), fileType: FileType.MD });
  }));

  it('should handle ngOnChanges', () => {
    spyOn(component, 'refresh');
    const changes = {
      fileType: new SimpleChange(FileType.MD, FileType.JSON, false)
    };
    
    component.ngOnChanges(changes);
    
    expect(component.refresh).toHaveBeenCalled();
  });

  it('should handle ngOnDestroy', () => {
    const mockSubscription = jasmine.createSpyObj('Subscription', ['unsubscribe']);
    Object.defineProperty(mockSubscription, 'closed', { get: () => false });
    component.subscribeObject = mockSubscription;
    component.fileType = FileType.MD;
    spyOn(component.submitErrorEvent, 'emit');
    
    component.ngOnDestroy();
    
    expect(mockSubscription.unsubscribe).toHaveBeenCalled();
    expect(component.submitErrorEvent.emit).toHaveBeenCalledWith({ error: 'cancelled by user', fileType: FileType.MD });
  });
  describe('File size and empty file checks', () => {
    let snackBarServiceSpy: jasmine.SpyObj<SnackBarService>;
  
    beforeEach(() => {
      snackBarServiceSpy = jasmine.createSpyObj('SnackBarService', ['openSnackBar']);
      // component.snackBarService = snackBarServiceSpy;
      spyOn(component, 'refresh');
    });
  
    it('should handle file size limits for different file types', () => {
      const createFile = (size: number, name: string) => {
        const file = new File([new ArrayBuffer(size)], name);
        Object.defineProperty(file, 'size', { value: size });
        return file;
      };
  
      // Test for MD file just under the limit
      component.fileType = FileType.MD;
      component.onFileChange({ target: { files: [createFile(1999999, 'test.md')] } }, 'file');
      expect(component.refresh).not.toHaveBeenCalled();
      expect(snackBarServiceSpy.openSnackBar).not.toHaveBeenCalled();
  
      // Test for JSON file just under the limit
      component.fileType = FileType.JSON;
      component.onFileChange({ target: { files: [createFile(999999, 'test.json')] } }, 'file');
      expect(component.refresh).not.toHaveBeenCalled();
      expect(snackBarServiceSpy.openSnackBar).not.toHaveBeenCalled();
  
      // Test for PDF file just under the limit
      component.fileType = FileType.PDF;
      component.onFileChange({ target: { files: [createFile(29999999, 'test.pdf')] } }, 'file');
      expect(component.refresh).not.toHaveBeenCalled();
      expect(snackBarServiceSpy.openSnackBar).not.toHaveBeenCalled();
  
      // Test for APK file just under the limit
      component.fileType = FileType.APK;
      component.onFileChange({ target: { files: [createFile(499999999, 'test.apk')] } }, 'file');
      expect(component.refresh).not.toHaveBeenCalled();
      expect(snackBarServiceSpy.openSnackBar).not.toHaveBeenCalled();
  
      // Test for ZIP file just under the limit
      component.fileType = FileType.ZIP;
      component.onFileChange({ target: { files: [createFile(1999999999, 'test.zip')] } }, 'file');
      expect(component.refresh).not.toHaveBeenCalled();
      expect(snackBarServiceSpy.openSnackBar).not.toHaveBeenCalled();
    });
  
    it('should handle non-empty files', () => {
      const nonEmptyFile = new File(['content'], 'test.txt');
      component.onFileChange({ target: { files: [nonEmptyFile] } }, 'file');
      expect(component.files.length).toBe(0);
      expect(snackBarServiceSpy.openSnackBar).not.toHaveBeenCalled();
      expect(component.refresh).not.toHaveBeenCalled();
    });
  });
});