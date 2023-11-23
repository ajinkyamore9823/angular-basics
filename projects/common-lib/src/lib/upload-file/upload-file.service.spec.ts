import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UploadFileService } from './upload-file.service';

describe('UploadFileService', () => {
  let service: UploadFileService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UploadFileService]
    });
    service = TestBed.inject(UploadFileService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should upload file successfully', () => {
    const mockUrl = 'https://example.com/upload';
    const mockFile = new File(['file content'], 'test.txt', { type: 'text/plain' });
    const mockResponse = { status: 'success' };

    service.uploadFile(mockUrl, mockFile).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(mockUrl);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toBe(mockFile);

    req.flush(mockResponse);
  });
});