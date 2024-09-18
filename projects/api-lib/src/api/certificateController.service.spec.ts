import { TestBed } from '@angular/core/testing';
import { CertificateControllerService } from "./certificateController.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';

describe("CertificateControllerService", () => {
  let service: CertificateControllerService;

  beforeEach(() => {
    const httpClientStub = ()=>({
      post:(url,param1,object) =>({}),
      get:(url,param1) =>({}),
      delete:(url,param1) =>({}),
      patch:(url,param1) =>({}),
      put:(url,param1,object) =>({}),
    });
    const cryptoServiceServiceStub = ()=>({
      decryptData:(param1)=>({dashboardMapServiceBasePath:'basePath'})
    })

    TestBed.configureTestingModule({
      providers : [
        CertificateControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(CertificateControllerService);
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

  it('should handle generateLeafCertificateUsingPOST method call',()=>{
    service.generateLeafCertificateUsingPOST({});
    expect(() => service.generateLeafCertificateUsingPOST(null)).toThrowError('Required parameter dto was null or undefined when calling generateLeafCertificateUsingPOST.');
  });

  it('should handle downloadCertificateByNameUsingGET method call',()=>{
    service.downloadCertificateByNameUsingGET('demo Certificate');
    expect(() => service.downloadCertificateByNameUsingGET(null)).toThrowError('Required parameter certificateName was null or undefined when calling downloadCertificateByNameUsingGET.');
  });

  it('should handle fetchCertificateNamesUsingGET method call',()=>{
    service.fetchCertificateNamesUsingGET('type-A',1,'Mock root');
    expect(() => service.fetchCertificateNamesUsingGET(null,1,'Mock root')).toThrowError('Required parameter certificateType was null or undefined when calling fetchCertificateNamesUsingGET.');
    expect(() => service.fetchCertificateNamesUsingGET('type-A',null,'Mock root')).toThrowError('Required parameter customerId was null or undefined when calling fetchCertificateNamesUsingGET.');
  });

  it('should handle generateDeviceCertificateUsingPOST method call',()=>{
    const obj:Blob={
      size: 0,
      type: '',
      arrayBuffer: function (): Promise<ArrayBuffer> {
        throw new Error('Function not implemented.');
      },
      slice: function (start?: number, end?: number, contentType?: string): Blob {
        throw new Error('Function not implemented.');
      },
      stream: function (): ReadableStream<Uint8Array> {
        throw new Error('Function not implemented.');
      },
      text: function (): Promise<string> {
        throw new Error('Function not implemented.');
      }
    }
    service.generateDeviceCertificateUsingPOST(1,obj,'1');
    expect(() => service.generateDeviceCertificateUsingPOST(null,obj,'1')).toThrowError('Required parameter customerId was null or undefined when calling generateDeviceCertificateUsingPOST.');
    expect(() => service.generateDeviceCertificateUsingPOST(1,null,'1')).toThrowError('Required parameter file was null or undefined when calling generateDeviceCertificateUsingPOST.');
    expect(() => service.generateDeviceCertificateUsingPOST(1,obj,null)).toThrowError('Required parameter serialNo was null or undefined when calling generateDeviceCertificateUsingPOST.');
  });

  it('should handle generateRootCertificateUsingPOST method call',()=>{
    service.generateRootCertificateUsingPOST({});
    expect(() => service.generateRootCertificateUsingPOST(null)).toThrowError('Required parameter dto was null or undefined when calling generateRootCertificateUsingPOST.');
  });

  it('should handle intermediateCertificateUsingPOST method call',()=>{
    service.intermediateCertificateUsingPOST({});
    expect(() => service.intermediateCertificateUsingPOST(null)).toThrowError('Required parameter dto was null or undefined when calling intermediateCertificateUsingPOST.');
  });

  it('should handle storeCertificateOnKeyVaultUsingPOST method call',()=>{
    const obj:Blob ={
      size: 0,
      type: '',
      arrayBuffer: function (): Promise<ArrayBuffer> {
        throw new Error('Function not implemented.');
      },
      slice: function (start?: number, end?: number, contentType?: string): Blob {
        throw new Error('Function not implemented.');
      },
      stream: function (): ReadableStream<Uint8Array> {
        throw new Error('Function not implemented.');
      },
      text: function (): Promise<string> {
        throw new Error('Function not implemented.');
      }
    }
    service.storeCertificateOnKeyVaultUsingPOST(obj);
    expect(() => service.storeCertificateOnKeyVaultUsingPOST(null)).toThrowError('Required parameter file was null or undefined when calling storeCertificateOnKeyVaultUsingPOST.');
  });

  it('should handle uploadOnDpsUsingPOST method call',()=>{
    const file:Blob ={
      size: 0,
      type: '',
      arrayBuffer: function (): Promise<ArrayBuffer> {
        throw new Error('Function not implemented.');
      },
      slice: function (start?: number, end?: number, contentType?: string): Blob {
        throw new Error('Function not implemented.');
      },
      stream: function (): ReadableStream<Uint8Array> {
        throw new Error('Function not implemented.');
      },
      text: function (): Promise<string> {
        throw new Error('Function not implemented.');
      }
    }
    service.uploadOnDpsUsingPOST(1,'1',file);
    expect(() => service.uploadOnDpsUsingPOST(null,'1',file)).toThrowError('Required parameter customerId was null or undefined when calling uploadOnDpsUsingPOST.');
    expect(() => service.uploadOnDpsUsingPOST(1,null,file)).toThrowError('Required parameter enrollmentGroupId was null or undefined when calling uploadOnDpsUsingPOST.');
    expect(() => service.uploadOnDpsUsingPOST(1,'1',null)).toThrowError('Required parameter file was null or undefined when calling uploadOnDpsUsingPOST.');
  });

  it('should handle getAllCitiesInStateUsingGET method call',()=>{
    service.getAllCitiesInStateUsingGET('India','Maharashtra');
    expect(() => service.getAllCitiesInStateUsingGET(null,'Maharashtra')).toThrowError('Required parameter country was null or undefined when calling getAllCitiesInStateUsingGET.');
    expect(() => service.getAllCitiesInStateUsingGET('India',null)).toThrowError('Required parameter state was null or undefined when calling getAllCitiesInStateUsingGET.');
  });

  it('should handle getAllCountriesUsingGET method call',()=>{
    service.getAllCountriesUsingGET();
  });

  it('should handle getAllStatesInCountryUsingGET method call',()=>{
    service.getAllStatesInCountryUsingGET('India');
    expect(() => service.getAllStatesInCountryUsingGET(null)).toThrowError('Required parameter country was null or undefined when calling getAllStatesInCountryUsingGET.');
  });

});

