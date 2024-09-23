import { TestBed } from '@angular/core/testing';
import { CommandExecutionResourceService } from "./commandExecutionResource.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, CommandRequestDTO, Configuration } from 'api-lib';

describe("CommandExecutionResourceService", () => {
  let service: CommandExecutionResourceService;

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
        CommandExecutionResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(CommandExecutionResourceService);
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

  it('should handle executeCommandOnDevicesUsingPOST method call',()=>{
    service.executeCommandOnDevicesUsingPOST({},1);
    expect(() => service.executeCommandOnDevicesUsingPOST(null,1)).toThrowError('Required parameter cmdExeRequestDTO was null or undefined when calling executeCommandOnDevicesUsingPOST.');
    expect(() => service.executeCommandOnDevicesUsingPOST({},null)).toThrowError('Required parameter commandId was null or undefined when calling executeCommandOnDevicesUsingPOST.');
  });

  it('should handle executeCommandUsingPOST method call',()=>{
    service.executeCommandUsingPOST(1,{},1);
    expect(() => service.executeCommandUsingPOST(null,{},1)).toThrowError('Required parameter commandId was null or undefined when calling executeCommandUsingPOST.');
    expect(() => service.executeCommandUsingPOST(1,null,1)).toThrowError('Required parameter commandExecutionRequestDTO was null or undefined when calling executeCommandUsingPOST.');
    expect(() => service.executeCommandUsingPOST(1,{},null)).toThrowError('Required parameter deviceId was null or undefined when calling executeCommandUsingPOST.');
  });

  it('should handle findAllCommandExecutionsUsingGET method call',()=>{
    service.findAllCommandExecutionsUsingGET(1,1,['abc']);
  });

  it('should handle getWithFilterCriteriaUsingPOST method call',()=>{
    const obj:CommandRequestDTO={
      filterCriteria: ''
    }
    service.getWithFilterCriteriaUsingPOST(obj,1,1,['abc']);
    expect(() => service.getWithFilterCriteriaUsingPOST(null)).toThrowError('Required parameter filterCriteria was null or undefined when calling getWithFilterCriteriaUsingPOST.');
  });

});
