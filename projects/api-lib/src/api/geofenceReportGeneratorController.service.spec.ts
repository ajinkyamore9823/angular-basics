import { TestBed } from '@angular/core/testing';
import { GeofenceReportGeneratorControllerService } from "./geofenceReportGeneratorController.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';


describe("GeofenceReportGeneratorControllerService", () => {
  let service: GeofenceReportGeneratorControllerService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
    });

    TestBed.configureTestingModule({
      providers : [
        GeofenceReportGeneratorControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(GeofenceReportGeneratorControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });

  it('should handle canConsumeForm method call', () => {
    service['canConsumeForm'](['multipart/form-data']);
    service['canConsumeForm']([]);
  });

  it('should handle downloadPdfReportUsingGET method call',()=>{
    service.downloadPdfReportUsingGET(1);
    expect(() => service.downloadPdfReportUsingGET(null)).toThrowError('Required parameter reportId was null or undefined when calling downloadPdfReportUsingGET.');
  });

  it('should handle exportToPDFUsingGET method call',()=>{
    service.exportToPDFUsingGET('10-10-2022','type-A','10-10-2023');
  });

});
