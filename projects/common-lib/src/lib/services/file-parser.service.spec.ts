import { TestBed, fakeAsync, tick , flush} from '@angular/core/testing';
import { FileParserService } from './file-parser.service';
import { IntercomService } from './intercom.service';
import * as JSZip from 'jszip';
import * as X2JS from 'x2js';
import * as CSVJSON from 'csvjson-csv2json';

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
});