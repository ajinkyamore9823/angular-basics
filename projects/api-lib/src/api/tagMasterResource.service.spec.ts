import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TagMasterResourceService } from 'api-lib';
import { TagMaster } from 'api-lib';

describe('TagMasterResourceService', () => {
  let service: TagMasterResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TagMasterResourceService]
    });
    service = TestBed.inject(TagMasterResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a tag master', (done) => {
    const mockTagMaster: TagMaster = {
      createdOn: new Date(),
      tag: 'test:tag',
      tagKey: 'test',
      tagValue: 'tag'
    };

    service.createTagMasterUsingPOST(mockTagMaster).subscribe(response => {
      expect(response).toEqual(mockTagMaster);
      done();
    });

    const req = httpMock.expectOne((request) => request.url.match(/\/api\/tags$/) !== null);
    expect(req.request.method).toBe('POST');
    req.flush(mockTagMaster);
  });

  it('should get all tag masters', (done) => {
    const mockTagMasters: TagMaster[] = [
      { createdOn: new Date(), tag: 'test1:tag1', tagKey: 'test1', tagValue: 'tag1' },
      { createdOn: new Date(), tag: 'test2:tag2', tagKey: 'test2', tagValue: 'tag2' }
    ];

    service.getAllTagMastersUsingGET().subscribe(response => {
      expect(response).toEqual(mockTagMasters);
      done();
    });

    const req = httpMock.expectOne((request) => request.url.match(/\/api\/tags$/) !== null);
    expect(req.request.method).toBe('GET');
    req.flush(mockTagMasters);
  });

  it('should get a tag master by id', (done) => {
    const mockTagMaster: TagMaster = {
      id: 1,
      createdOn: new Date(),
      tag: 'test:tag',
      tagKey: 'test',
      tagValue: 'tag'
    };

    service.getTagMasterUsingGET(1).subscribe(response => {
      expect(response).toEqual(mockTagMaster);
      done();
    });

    const req = httpMock.expectOne((request) => request.url.match(/\/api\/tags\/1$/) !== null);
    expect(req.request.method).toBe('GET');
    req.flush(mockTagMaster);
  });

  it('should update a tag master', (done) => {
    const mockTagMaster: TagMaster = {
      id: 1,
      createdOn: new Date(),
      tag: 'updated:tag',
      tagKey: 'updated',
      tagValue: 'tag'
    };

    service.updateTagMasterUsingPUT(mockTagMaster).subscribe(response => {
      expect(response).toEqual(mockTagMaster);
      done();
    });

    const req = httpMock.expectOne((request) => request.url.match(/\/api\/tags$/) !== null);
    expect(req.request.method).toBe('PUT');
    req.flush(mockTagMaster);
  });

  it('should delete a tag master', (done) => {
    service.deleteTagMasterUsingDELETE(1).subscribe(response => {
      expect(response).toBeNull();
      done();
    });

    const req = httpMock.expectOne((request) => request.url.match(/\/api\/tags\/1$/) !== null);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
  describe('canConsumeForm', () => {
    it('should return true if consumes contains "multipart/form-data"', () => {
      const consumes = ['multipart/form-data', 'application/json'];
      expect(service['canConsumeForm'](consumes)).toBeTruthy();
    });

    it('should return false if consumes does not contain "multipart/form-data"', () => {
      const consumes = ['application/json'];
      expect(service['canConsumeForm'](consumes)).toBeFalsy();
    });
  });
});
