import { TestBed } from '@angular/core/testing';
import { FileUploadServiceService } from './file-upload-service.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('FileUploadServiceService', () => {
  let service: FileUploadServiceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule], 
      providers: [FileUploadServiceService]
    });
    service = TestBed.inject(FileUploadServiceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); 
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve text files', () => {
    const mockFiles = ['file1.txt', 'file2.txt'];
    service.getTxtFiles().subscribe(files => {
      expect(files).toEqual(mockFiles);
    });

    const req = httpMock.expectOne('http://3.223.245.113:4000/getJsonFiles');
    expect(req.request.method).toBe('GET');
    req.flush(mockFiles);
  });

  it('should parse a file', () => {
    const fileName = 'example.txt';
    const mockResponse = { success: true, fileName: fileName, data: {} };

    service.parseFile(fileName).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://3.223.245.113:4000/parseFile');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ fileName: fileName });
    req.flush(mockResponse);
  });
});