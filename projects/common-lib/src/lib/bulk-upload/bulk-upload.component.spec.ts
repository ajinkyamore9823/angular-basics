import { SharedMaterialLibModule } from 'shared-material-lib';
import { async, ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { BulkUploadComponent } from './bulk-upload.component';
import { BsModalRef, ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { BrowserModule, By } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { BulkUploadService } from './bulk-upload.service';
import { FilterPipe } from '../pipes/filter.pipe';
import { Component, ViewChild, ElementRef} from '@angular/core';

let mockBulkUploadJson = '[{"SOLDTO":"77777","CONTRACTNUMBER":"PEE111222333","DEVICES":[{"IMEI_NUMBER":"954337100108297"}]}]'
@Component({
  selector: 'bulk-upload-test',
  template: `
  <div>
  <input #upload class="uploading" accept=".json" type="file" (change)="onFileChange($event,'upload')" />
  or
  <a class="browse" (click)="onLinkClick()"> Browse</a>
</div>
  `
})

class TestComponent {
  @ViewChild('upload', { static: false }) upload: ElementRef<HTMLElement>;
}

interface WindowWithFileReader extends Window {
  FileReader: any;
}

interface MockFileReader {
  result: string;
  onerror(): void;
  onload(): void;
  readAsText(): void;
}

class MockFileReader {
  onerror() {}
  onload() {}
  readAsText() {
    this.result = mockBulkUploadJson;
    this.onload();
  }
}

describe('BulkUploadComponent', () => {
  let component: BulkUploadComponent;
  let fixture: ComponentFixture<BulkUploadComponent>;
  // let mockComponet: TestComponent;
  // let fixtureMockComponet: ComponentFixture<TestComponent>;
  let service: BulkUploadService;
  let bsModalRef: BsModalRef;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ModalModule.forRoot(), FormsModule, BrowserModule, BsDropdownModule, SharedMaterialLibModule],
      declarations: [ BulkUploadComponent, FilterPipe ],
      providers: [BsModalRef]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BulkUploadComponent);
    component = fixture.componentInstance;

//    fixtureMockComponet = TestBed.createComponent(TestComponent);
//    mockComponet = fixtureMockComponet.componentInstance;

    service = TestBed.get(BulkUploadService);
    bsModalRef = fixture.debugElement.injector.get(BsModalRef);
    component.modalTitle = 'bulkUpload';
    fixture.detectChanges();
  });

  afterEach(() => {
     mockBulkUploadJson = '[{"SOLDTO":"77777","CONTRACTNUMBER":"PEE111222333","DEVICES":[{"IMEI_NUMBER":"954337100108297"}]}]';
    (window as WindowWithFileReader).FileReader = FileReader;
  });
  

  it('should create', () => {
    expect(component).toBeDefined();
  });

  it('should define closeModal method', () => {
    expect(component.closeModal).toBeDefined();
  });
  it('should define onButtonClick method', () => {
    expect(component.onButtonClick).toBeDefined();
  });

  it('should call closeModal function on onButtonFunction call', () => {
    const closeModalMethod = spyOn(component, 'closeModal');
    const emitEventSpy = spyOn(service, 'emitEvent');

    component.objectOfView = service;
    component.onButtonClick('Test', 'openBulkUpload');
    expect(closeModalMethod).toHaveBeenCalled();
    expect(emitEventSpy).toHaveBeenCalledWith('Test');

  });

  it('should call hide function of modal service on closeModal methood call', () => {
    const bsModalRefHide = spyOn(bsModalRef, 'hide');
    component.closeModal();
    expect(bsModalRefHide).toHaveBeenCalled();
  });

  it('should call onLinkClick()  ', () => {
    let input = fixture.debugElement.query(By.css('input[type=file]')).nativeElement;
    const uploadClickSpy = spyOn(input, 'click');
    component.onLinkClick();
    expect(uploadClickSpy).toHaveBeenCalled();
  });

  it('should call onFileChange()', () => {
    let input  = fixture.debugElement.query(By.css('input[type=file]')).nativeElement;

    // check that the event handler has been called
    spyOn(component, 'onFileChange').and.callThrough();
    input.dispatchEvent(new Event('change'));
    expect(component.onFileChange).toHaveBeenCalled();  
  });

  it(' should read file content with mock json', () => {
    (window as WindowWithFileReader).FileReader = MockFileReader;
    const closeModalMethod = spyOn(component, 'closeModal');
    const emitEventSpy = spyOn(service, 'emitEvent');
    component.objectOfView = service;

    let file={file: {name: "imei_numbers_20191204_143104 (1).json", lastModified: 1575961291246, lastModifiedDate: 'Tue Dec 10 2019 12:31:31 GMT+0530 (India Standard Time)', webkitRelativePath: "", size: 206}, size: 8, type: 'json', slice: null};
    const mockFile = new File([file], 'filename.json', { type: 'json' });
    const mockEvt = { target: { files: [mockFile] , result: file} };
    component.onFileChange(mockEvt,'upload');
    expect(component.modalTitle).toEqual('bulkUpload');

    expect(closeModalMethod).toHaveBeenCalled();
    expect(emitEventSpy).toHaveBeenCalledWith(mockBulkUploadJson);
  })

  it(' should read file content with mock text', () => {
    (window as WindowWithFileReader).FileReader = MockFileReader;
    let file={file: {name: "imei_numbers_20191204_143104 (1).text", lastModified: 1575961291246, lastModifiedDate: 'Tue Dec 10 2019 12:31:31 GMT+0530 (India Standard Time)', webkitRelativePath: "", size: 206}, size: 8, type: 'text', slice: null};
    const mockFile = new File([file], 'filename.text', { type: 'text' });
    const mockEvt = { target: { files: [mockFile] } };
    component.onFileChange(mockEvt,'upload');
    expect(component.modalTitle).toEqual('wrong_file_format');
  })

  it(' should not read file content with invalid json', () => {
    mockBulkUploadJson = '[{"SOLDTO":"77777","CONTRACTNUMBER":"PEE111222333","DEVICES":[{"IMEI_NUMBER":"954337100108297"}';
    (window as WindowWithFileReader).FileReader = MockFileReader;
    let file={file: {name: "imei_numbers_20191204_143104 (1).json", lastModified: 1575961291246, lastModifiedDate: 'Tue Dec 10 2019 12:31:31 GMT+0530 (India Standard Time)', webkitRelativePath: "", size: 206}, size: 8, type: 'text', slice: null};
    const mockFile = new File([file], 'filename.json', { type: 'json' });
    const mockEvt = { target: { files: [mockFile] } };
    component.onFileChange(mockEvt,'upload');
    expect(component.modalTitle).toEqual('wrong_file_format1');
  })

  it(' should not read file content with invalid json with no devices', () => {
    mockBulkUploadJson = '[{"SOLDTO":"77777"}]';
    (window as WindowWithFileReader).FileReader = MockFileReader;
    let file={file: {name: "imei_numbers_20191204_143104 (1).json", lastModified: 1575961291246, lastModifiedDate: 'Tue Dec 10 2019 12:31:31 GMT+0530 (India Standard Time)', webkitRelativePath: "", size: 206}, size: 8, type: 'text', slice: null};
    const mockFile = new File([file], 'filename.json', { type: 'json' });
    const mockEvt = { target: { files: [mockFile] } };
    component.onFileChange(mockEvt,'upload');
    expect(component.modalTitle).toEqual('wrong_file_format1');
  })

  it(' should not read file content with invalid json with empty array', () => {
    mockBulkUploadJson = '[]';
    (window as WindowWithFileReader).FileReader = MockFileReader;
    let file={file: {name: "imei_numbers_20191204_143104 (1).json", lastModified: 1575961291246, lastModifiedDate: 'Tue Dec 10 2019 12:31:31 GMT+0530 (India Standard Time)', webkitRelativePath: "", size: 206}, size: 8, type: 'text', slice: null};
    const mockFile = new File([file], 'filename.json', { type: 'json' });
    const mockEvt = { target: { files: [mockFile] } };
    component.onFileChange(mockEvt,'upload');
    expect(component.modalTitle).toEqual('wrong_file_format1');
  })

  it('should onButtonClick with openBulkUpload and wrong_file_format', () => {
    const closeModalMethod = spyOn(component, 'closeModal');
    component.onButtonClick('wrong_file_format', 'openBulkUpload');
    expect(component.modalTitle).toEqual('bulkUpload');
    component.onButtonClick('bulkUpload', 'close');
    expect(closeModalMethod).toHaveBeenCalled();
    component.onButtonClick('wrong_file_format', 'close');
    expect(closeModalMethod).toHaveBeenCalled();
  })

  it('should filesDropped', () => {
    spyOn(component, 'onFileChange');
    component.filesDropped([{file: null}]);
    expect(component.files.length).toEqual(1);
    expect(component.onFileChange).toHaveBeenCalled();
  })

  it('should filterImportedDevices', () => {
    const devices = [{status:"IGNORED"},{status:"IMPORTED"}];
    expect(component.filterImportedDevices(devices)).toEqual([{"status":"IMPORTED"}]);
  })

  it('should filterImportedDevices', () => {
    const devices = [{status:"IGNORED"},{status:"IMPORTED"}];
    expect(component.filterIgnoredDevices(devices)).toEqual([{"status":"IGNORED"}]);
  })

});
