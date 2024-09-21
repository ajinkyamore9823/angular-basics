import { TestBed } from '@angular/core/testing';
import { CommandResourceService } from "./commandResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, CommandRequestDTO, Configuration } from 'api-lib';

describe("CommandResourceService", () => {
  let service: CommandResourceService;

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
        CommandResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(CommandResourceService);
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

  it('should handle createAllCommandUsingPOST method call',()=>{
    service.createAllCommandUsingPOST(1,[]);
    expect(() => service.createAllCommandUsingPOST(null,[])).toThrowError('Required parameter deviceTypeId was null or undefined when calling createAllCommandUsingPOST.');
    expect(() => service.createAllCommandUsingPOST(1,null)).toThrowError('Required parameter requestDTOList was null or undefined when calling createAllCommandUsingPOST.');
  });

  it('should handle createCommandUsingPOST method call',()=>{
    service.createCommandUsingPOST({});
    expect(() => service.createCommandUsingPOST(null)).toThrowError('Required parameter requestDTO was null or undefined when calling createCommandUsingPOST.');
  });

  it('should handle getAllWritebackCommmandsUsingGET method call',()=>{
    service.getAllWritebackCommmandsUsingGET(1,2,['abc']);
  });

  it('should handle getByDeviceIDUsingGET method call',()=>{
    service.getByDeviceIDUsingGET(1);
    expect(() => service.getByDeviceIDUsingGET(null)).toThrowError('Required parameter deviceId was null or undefined when calling getByDeviceIDUsingGET.');
  });

  it('should handle getByDeviceTypeIDUsingGET method call',()=>{
    service.getByDeviceTypeIDUsingGET(1);
    expect(() => service.getByDeviceTypeIDUsingGET(null)).toThrowError('Required parameter deviceTypeId was null or undefined when calling getByDeviceTypeIDUsingGET.');
  });

  it('should handle getCommandStatusUsingGET method call',()=>{
    service.getCommandStatusUsingGET(1,1,1,1,['abc']);
    expect(() => service.getCommandStatusUsingGET(null,1)).toThrowError('Required parameter customerId was null or undefined when calling getCommandStatusUsingGET.');
    expect(() => service.getCommandStatusUsingGET(1,null)).toThrowError('Required parameter deviceTypeId was null or undefined when calling getCommandStatusUsingGET.');
  });

  it('should handle getWithFilterCriteriaUsingPOST1 method call',()=>{
    const mockParam:CommandRequestDTO ={
      filterCriteria: ''
    }
    service.getWithFilterCriteriaUsingPOST1(mockParam,1,1,['abc']);
    expect(() => service.getWithFilterCriteriaUsingPOST1(null)).toThrowError('Required parameter filterCriteria was null or undefined when calling getWithFilterCriteriaUsingPOST1.');
  });

  it('should handle updateCommandVersionUsingPUT method call',()=>{
    service.updateCommandVersionUsingPUT(1,{});
    expect(() => service.updateCommandVersionUsingPUT(null,{})).toThrowError('Required parameter id was null or undefined when calling updateCommandVersionUsingPUT.');
    expect(() => service.updateCommandVersionUsingPUT(1,null)).toThrowError('Required parameter requestPutDTO was null or undefined when calling updateCommandVersionUsingPUT.');
  });

  it('should handle getCommandByIDUsingGET method call',()=>{
    service.getCommandByIDUsingGET(1);
    expect(() => service.getCommandByIDUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getCommandByIDUsingGET.');
  });

});
