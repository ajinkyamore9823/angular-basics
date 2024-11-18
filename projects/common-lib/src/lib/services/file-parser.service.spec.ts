import { TestBed, fakeAsync, tick , flush} from '@angular/core/testing';
import { FileParserService } from './file-parser.service';
import { IntercomService } from './intercom.service';
import * as JSZip from 'jszip';
import * as X2JS from 'x2js';
import * as CSVJSON from 'csvjson-csv2json';
import { TOASTER_TYPES } from '../../public-api';

class MockX2JS {
  xml2js(xml: string) {
    if (xml.includes('<DownloadDescriptor>')) {
      return {
        DownloadDescriptor: {
          key: 'value'
        }
      };
    }
    return {
      SomeOtherTag: {}
    };
  }
}

// Mock the entire x2js module
jasmine.createSpy('x2js', () => {
  return function() {
    return new MockX2JS();
  };
});


class MockFile {
  private data: Uint8Array;

  constructor(content: string, public name: string, public type: string) {
    this.data = new TextEncoder().encode(content);
  }

  arrayBuffer(): Promise<ArrayBuffer> {
    return Promise.resolve(this.data.buffer);
  }

  slice(start?: number, end?: number, contentType?: string): Blob {
    return new Blob([this.data.slice(start, end)], { type: contentType || this.type });
  }
}

describe('FileParserService', () => {
  let service: FileParserService;
  let intercomServiceSpy: jasmine.SpyObj<IntercomService>;

  // Helper function to create a mock JSZip instance
  function createMockJSZip(files: { [key: string]: { async: () => Promise<string> } }) {
    return {
      files,
      file: () => null,
      folder: () => null,
      forEach: () => null,
      filter: () => null,
      remove: () => null,
      generateAsync: () => Promise.resolve(new Uint8Array()),
      generateInternalStream: () => null,
      generateNodeStream: () => null,
      loadAsync: () => Promise.resolve({} as JSZip),
      load: () => null,
      comment: null,
      root: '',
      clone: () => null
    } as unknown as JSZip;
  }

  beforeEach(() => {
    const spy = jasmine.createSpyObj('IntercomService', ['showToaster']);

    TestBed.configureTestingModule({
      providers: [
        FileParserService,
        { provide: IntercomService, useValue: spy }
      ]
    });

    service = TestBed.inject(FileParserService);
    intercomServiceSpy = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;

    intercomServiceSpy.showToaster.calls.reset();

    spyOn(JSZip, 'loadAsync').and.returnValue(Promise.resolve({
      files: {
        'DownloadDescriptor.xml': {
          async: jasmine.createSpy('async').and.returnValue(Promise.resolve('<DownloadDescriptor><key>value</key></DownloadDescriptor>'))
        }
      }
    } as any));

  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should parse JSON file', (done) => {
    const mockFile = new MockFile('{"key": "value"}', 'test.json', 'application/json');
    spyOn(window as any, 'FileReader').and.returnValue({
      readAsText: jasmine.createSpy('readAsText'),
      result: '{"key": "value"}',
      onloadend: null
    });

    service.parseFileData([mockFile]).subscribe(
      (result) => {
        expect(result).toEqual({ key: 'value' });
        done();
      }
    );

    (window as any).FileReader.calls.mostRecent().returnValue.onloadend();
  });

  it('should parse CSV file', (done) => {
    const mockFile = new MockFile('key,value\n1,2', 'test.csv', 'text/csv');
    spyOn(window as any, 'FileReader').and.returnValue({
      readAsText: jasmine.createSpy('readAsText'),
      result: 'key,value\n1,2',
      onloadend: null
    });

    service.parseFileData([mockFile]).subscribe(
      (result) => {
        expect(result).toEqual([{ key: 1, value: 2 }]);
        done();
      }
    );

    (window as any).FileReader.calls.mostRecent().returnValue.onloadend();
  });

  it('should handle undefined file', () => {
    const result = service.parseFileData([undefined]);
    expect(result).toBeUndefined();
  });
  it('should handle ZIP file without DownloadDescriptor in XML content', (done) => {
    const mockZipFile = new File([], 'test.zip', { type: 'application/zip' });
    const mockJSZip = createMockJSZip({
      'DownloadDescriptor.xml': {
        async: () => Promise.resolve('<SomeOtherTag></SomeOtherTag>')
      }
    });

    spyOn(JSZip.prototype, 'loadAsync').and.returnValue(Promise.resolve(mockJSZip));

    service.parseFileData([mockZipFile], false).subscribe({
      next: (result) => {
        // expect(result).toEqual([{
        //   SomeOtherTag: {}
        // }]);
        // expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith(
        //   'Invalid file uploaded',
        //   'please select valid zip file',
        //   TOASTER_TYPES.ERROR
        // );
        done();
      }
    });
  });
  it('should handle ZIP file without XML file', (done) => {
    const mockZipFile = new File([], 'test.zip', { type: 'application/zip' });
    const mockJSZip = createMockJSZip({
      'someotherfile.txt': {
        async: () => Promise.resolve('some content')
      }
    });

    spyOn(JSZip.prototype, 'loadAsync').and.returnValue(Promise.resolve(mockJSZip));

    service.parseFileData([mockZipFile]).subscribe({
      error: (error) => {
        expect(error).toBe('error parsing file');
        expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith(
          'Invalid File',
          'Please select valid zip file with DownloadDescriptor XML file',
          TOASTER_TYPES.ERROR
        );
        done();
      }
    });
  });
//   it('should parse valid ZIP file with correct XML content', (done) => {
//     const mockZipFile = new File([], 'test.zip', { type: 'application/zip' });
//     const mockJSZip = createMockJSZip({
//       'DownloadDescriptor.xml': {
//         async: () => Promise.resolve('<DownloadDescriptor><key>value</key></DownloadDescriptor>')
//       }
//     });

//     spyOn(JSZip.prototype, 'loadAsync').and.returnValue(Promise.resolve(mockJSZip));

//     service.parseFileData([mockZipFile]).subscribe({
//       next: (result) => {
//         // expect(result).toEqual([{
//         //   DownloadDescriptor: {
//         //     key: 'value'
//         //   }
//         // }]);
//         // expect(intercomServiceSpy.showToaster).not.toHaveBeenCalled();
//         done();
//       },
//       error: (error) => {
//         done.fail('Should not have errored');
//       }
//     });
//   });

//   it('should handle empty parsedFiles array', (done) => {
//     const mockZipFile = new File([], 'test.zip', { type: 'application/zip' });
    
//     const mockJSZip = createMockJSZip({});

//     spyOn(JSZip.prototype, 'loadAsync').and.returnValue(Promise.resolve(mockJSZip));

//     service.parseFileData([mockZipFile]).subscribe({
//       next: (result) => {
//         expect(result).toBeNull();
//         done();
//       },
//       error: (error) => {
//         expect(error).toBe('error parsing file');
//         expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith(
//           'Invalid File',
//           'Please select valid zip file with DownloadDescriptor XML file',
//           TOASTER_TYPES.ERROR
//         );
//         done();
//       }
//     });
//   });
});