import { TestBed } from '@angular/core/testing';
import { FilterVehiclesResourceService } from "./filterVehiclesResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration } from 'api-lib';
import { VehicleFilterCriteriaRequestDTO } from '../model/vehicleFilterCriteriaRequestDTO';

describe("FilterVehiclesResourceService", () => {
  let service: FilterVehiclesResourceService;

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
        FilterVehiclesResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(FilterVehiclesResourceService);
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

  it('should handle getAllAvailableVehicleFiltersUsingGET method call',()=>{
    service.getAllAvailableVehicleFiltersUsingGET(1);
    expect(() => service.getAllAvailableVehicleFiltersUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getAllAvailableVehicleFiltersUsingGET.');
  });

  it('should handle getFilteredVehiclesListUsingPOST method call',()=>{
    const mockParam:VehicleFilterCriteriaRequestDTO={};
    service.getFilteredVehiclesListUsingPOST(1,mockParam,1,'abc',2,['abc']);
    expect(() => service.getFilteredVehiclesListUsingPOST(null,mockParam)).toThrowError('Required parameter customerId was null or undefined when calling getFilteredVehiclesListUsingPOST.');
    expect(() => service.getFilteredVehiclesListUsingPOST(1,null)).toThrowError('Required parameter filterCriteria was null or undefined when calling getFilteredVehiclesListUsingPOST.');
  });


});
