import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { TblStatusMasterResourceService } from './tblStatusMasterResource.service';
import { TblStatusMaster } from '../model/tblStatusMaster';

describe('TblStatusMasterResourceService', () => {
  let service: TblStatusMasterResourceService;
  let httpClientSpy: jasmine.SpyObj<HttpClient>;

  beforeEach(() => {
    httpClientSpy = jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']);
    
    TestBed.configureTestingModule({
      providers: [
        TblStatusMasterResourceService,
        { provide: HttpClient, useValue: httpClientSpy },
        { provide: 'BASE_PATH', useValue: 'http://example.com' }
      ]
    });
    service = TestBed.inject(TblStatusMasterResourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a TblStatusMaster', (done: DoneFn) => {
    const dummyStatusMaster: TblStatusMaster = { status: 'Active', description: 'Test Status' };
    httpClientSpy.post.and.returnValue(of(dummyStatusMaster));

    service.createTblStatusMasterUsingPOST(dummyStatusMaster).subscribe({
      next: response => {
        expect(response).toEqual(dummyStatusMaster);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.post.calls.count()).toBe(1);
  });

  it('should delete a TblStatusMaster', (done: DoneFn) => {
    const id = 1;
    httpClientSpy.delete.and.returnValue(of({}));

    service.deleteTblStatusMasterUsingDELETE(id).subscribe({
      next: response => {
        expect(response).toBeTruthy();
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.delete.calls.count()).toBe(1);
  });

  it('should get all TblStatusMasters', (done: DoneFn) => {
    const dummyStatusMasters: TblStatusMaster[] = [
      { id: 1, status: 'Active', description: 'Test Status 1' },
      { id: 2, status: 'Inactive', description: 'Test Status 2' }
    ];
    httpClientSpy.get.and.returnValue(of(dummyStatusMasters));

    service.getAllTblStatusMastersUsingGET().subscribe({
      next: response => {
        expect(response).toEqual(dummyStatusMasters);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.get.calls.count()).toBe(1);
  });

  it('should get a TblStatusMaster by id', (done: DoneFn) => {
    const id = 1;
    const dummyStatusMaster: TblStatusMaster = { id: 1, status: 'Active', description: 'Test Status' };
    httpClientSpy.get.and.returnValue(of(dummyStatusMaster));

    service.getTblStatusMasterUsingGET(id).subscribe({
      next: response => {
        expect(response).toEqual(dummyStatusMaster);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.get.calls.count()).toBe(1);
  });

  it('should update a TblStatusMaster', (done: DoneFn) => {
    const dummyStatusMaster: TblStatusMaster = { id: 1, status: 'Updated', description: 'Updated Test Status' };
    httpClientSpy.put.and.returnValue(of(dummyStatusMaster));

    service.updateTblStatusMasterUsingPUT(dummyStatusMaster).subscribe({
      next: response => {
        expect(response).toEqual(dummyStatusMaster);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.put.calls.count()).toBe(1);
  });
});