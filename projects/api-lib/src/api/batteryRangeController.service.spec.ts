import { TestBed } from '@angular/core/testing';
import { BatteryRangeControllerService } from "./batteryRangeController.service";
import { HttpClient } from '@angular/common/http';
import { CryptoServiceService } from 'common-lib';
import { BASE_PATH, Configuration } from 'api-lib';
import { DatasetDTO } from '../model/datasetDTO';
import { ModelTrainingReqDTO } from '../model/modelTrainingReqDTO';
import { VinDTO } from '../model/vinDTO';

describe("BatteryRangeControllerService", () => {
  let service: BatteryRangeControllerService;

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
        BatteryRangeControllerService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: { basePath:'basePath' } }
      ]
    });
    service = TestBed.inject(BatteryRangeControllerService);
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

  it('should handle getAllDataSetsUsingGET method call',()=>{
    service.getAllDataSetsUsingGET('EV_RANGE_PREDICTION');
    expect(() => service.getAllDataSetsUsingGET(null)).toThrowError('Required parameter metaAlgorithms was null or undefined when calling getAllDataSetsUsingGET.');
  });

  it('should handle createDataSetEntryUsingPOST method call',()=>{
    const mockData:DatasetDTO = {
      title:'',
      vin:''
    }
    service.createDataSetEntryUsingPOST(mockData,'EV_RANGE_PREDICTION');
    expect(() => service.createDataSetEntryUsingPOST(null,'EV_RANGE_PREDICTION')).toThrowError('Required parameter dto was null or undefined when calling createDataSetEntryUsingPOST.');
    expect(() => service.createDataSetEntryUsingPOST(mockData,null)).toThrowError('Required parameter metaAlgorithms was null or undefined when calling createDataSetEntryUsingPOST.');
  });

  it('should handle createTrainingDataSetUsingPOST method call',()=>{
    const request:ModelTrainingReqDTO = {}
    service.createTrainingDataSetUsingPOST('1','EV_RANGE_PREDICTION',request);
    expect(() => service.createTrainingDataSetUsingPOST(null,'EV_RANGE_PREDICTION',request)).toThrowError('Required parameter datasetId was null or undefined when calling createTrainingDataSetUsingPOST.');
    expect(() => service.createTrainingDataSetUsingPOST('1',null,request)).toThrowError('Required parameter metaAlgorithms was null or undefined when calling createTrainingDataSetUsingPOST.');
    expect(() => service.createTrainingDataSetUsingPOST('1','EV_RANGE_PREDICTION',null)).toThrowError('Required parameter request was null or undefined when calling createTrainingDataSetUsingPOST.');
  });

  it('should handle deleteDataSetUsingDELETE method call',()=>{
    service.deleteDataSetUsingDELETE('1','EV_RANGE_PREDICTION');
    expect(() => service.deleteDataSetUsingDELETE(null,'EV_RANGE_PREDICTION')).toThrowError('Required parameter dataSetId was null or undefined when calling deleteDataSetUsingDELETE.');
    expect(() => service.deleteDataSetUsingDELETE('1',null)).toThrowError('Required parameter metaAlgorithms was null or undefined when calling deleteDataSetUsingDELETE.');
  });

  it('should handle getAllFleetInsightsUsingGET method call',()=>{
    service.getAllFleetInsightsUsingGET();
  });

  it('should handle getAllTimeDegradationUsingGET method call',()=>{
    service.getAllTimeDegradationUsingGET('1');
    expect(() => service.getAllTimeDegradationUsingGET(null)).toThrowError('Required parameter vin was null or undefined when calling getAllTimeDegradationUsingGET.');
  });

  it('should handle getAllVinUsingGET method call',()=>{
    service.getAllVinUsingGET();
  });

  it('should handle getDetailsOfSohUsingGET method call',()=>{
    service.getDetailsOfSohUsingGET('1');
    expect(() => service.getDetailsOfSohUsingGET(null)).toThrowError('Required parameter vin was null or undefined when calling getDetailsOfSohUsingGET.');
  });


  it('should handle getDetailsOfTemperatureUsingGET method call',()=>{
    service.getDetailsOfTemperatureUsingGET('1');
    expect(() => service.getDetailsOfTemperatureUsingGET(null)).toThrowError('Required parameter vin was null or undefined when calling getDetailsOfTemperatureUsingGET.');
  });

  it('should handle getDetailsOfVinUsingGET method call',()=>{
    service.getDetailsOfVinUsingGET(1);
    expect(() => service.getDetailsOfVinUsingGET(null)).toThrowError('Required parameter vin was null or undefined when calling getDetailsOfVinUsingGET.');
  });


  it('should handle getJobsByAlgorithmIdAndDatSetIdUsingGET method call',()=>{
    service.getJobsByAlgorithmIdAndDatSetIdUsingGET('1','EV_RANGE_PREDICTION');
    expect(() => service.getJobsByAlgorithmIdAndDatSetIdUsingGET(null,'EV_RANGE_PREDICTION')).toThrowError('Required parameter datasetId was null or undefined when calling getJobsByAlgorithmIdAndDatSetIdUsingGET.');
    expect(() => service.getJobsByAlgorithmIdAndDatSetIdUsingGET('1',null)).toThrowError('Required parameter metaAlgorithms was null or undefined when calling getJobsByAlgorithmIdAndDatSetIdUsingGET.');
  });

  it('should handle getMetaExploratoryAnalysisForAlgorithmIdUsingGET method call',()=>{
    service.getMetaExploratoryAnalysisForAlgorithmIdUsingGET('EV_RANGE_PREDICTION');
    expect(() => service.getMetaExploratoryAnalysisForAlgorithmIdUsingGET(null)).toThrowError('Required parameter metaAlgorithms was null or undefined when calling getMetaExploratoryAnalysisForAlgorithmIdUsingGET.');
  });

  it('should handle getMetaExploratoryAnalysisUsingGET method call',()=>{
    service.getMetaExploratoryAnalysisUsingGET('1','1','EV_RANGE_PREDICTION');
    expect(() => service.getMetaExploratoryAnalysisUsingGET(null,'1','EV_RANGE_PREDICTION')).toThrowError('Required parameter datasetId was null or undefined when calling getMetaExploratoryAnalysisUsingGET.');
    expect(() => service.getMetaExploratoryAnalysisUsingGET('1',null,'EV_RANGE_PREDICTION')).toThrowError('Required parameter exploratoryAnalysisId was null or undefined when calling getMetaExploratoryAnalysisUsingGET.');
    expect(() => service.getMetaExploratoryAnalysisUsingGET('1','1',null)).toThrowError('Required parameter metaAlgorithms was null or undefined when calling getMetaExploratoryAnalysisUsingGET.');
  });

  it('should handle getModelsByAlgorithmIdAndDatSetIdUsingGET method call',()=>{
    service.getModelsByAlgorithmIdAndDatSetIdUsingGET('1','EV_RANGE_PREDICTION');
    expect(() => service.getModelsByAlgorithmIdAndDatSetIdUsingGET(null,'EV_RANGE_PREDICTION')).toThrowError('Required parameter datasetId was null or undefined when calling getModelsByAlgorithmIdAndDatSetIdUsingGET.');
    expect(() => service.getModelsByAlgorithmIdAndDatSetIdUsingGET('1',null)).toThrowError('Required parameter metaAlgorithms was null or undefined when calling getModelsByAlgorithmIdAndDatSetIdUsingGET.');
  });

  it('should handle getTrainingResultsUsingGET method call',()=>{
    service.getTrainingResultsUsingGET('1','EV_RANGE_PREDICTION','1');
    expect(() => service.getTrainingResultsUsingGET(null,'EV_RANGE_PREDICTION','1')).toThrowError('Required parameter datasetId was null or undefined when calling getTrainingResultsUsingGET.');
    expect(() => service.getTrainingResultsUsingGET('1',null,'1')).toThrowError('Required parameter metaAlgorithms was null or undefined when calling getTrainingResultsUsingGET.');
    expect(() => service.getTrainingResultsUsingGET('1','EV_RANGE_PREDICTION',null)).toThrowError('Required parameter modelId was null or undefined when calling getTrainingResultsUsingGET.');
  });

  it('should handle getUploadURLUsingPOST method call',()=>{
    const request:VinDTO = {}
    service.getUploadURLUsingPOST('1','EV_RANGE_PREDICTION',request);
    expect(() => service.getUploadURLUsingPOST(null,'EV_RANGE_PREDICTION',request)).toThrowError('Required parameter dataSetId was null or undefined when calling getUploadURLUsingPOST.');
    expect(() => service.getUploadURLUsingPOST('1',null,request)).toThrowError('Required parameter metaAlgorithms was null or undefined when calling getUploadURLUsingPOST.');
    expect(() => service.getUploadURLUsingPOST('1','EV_RANGE_PREDICTION',null)).toThrowError('Required parameter vinDTO was null or undefined when calling getUploadURLUsingPOST.');
  });

  it('should handle mapDatasetUsingPOST method call',()=>{
    service.mapDatasetUsingPOST('1');
    expect(() => service.mapDatasetUsingPOST(null)).toThrowError('Required parameter dataSetId was null or undefined when calling mapDatasetUsingPOST.');
  });

  it('should handle processFileUsingPOST method call',()=>{
    service.processFileUsingPOST('1','EV_RANGE_PREDICTION');
    expect(() => service.processFileUsingPOST(null,'EV_RANGE_PREDICTION')).toThrowError('Required parameter dataSetId was null or undefined when calling processFileUsingPOST.');
    expect(() => service.processFileUsingPOST('EV_RANGE_PREDICTION',null)).toThrowError('Required parameter metaAlgorithms was null or undefined when calling processFileUsingPOST.');
  });

  it('should handle updateDataSetUsingPATCH method call',()=>{
    service.updateDataSetUsingPATCH('1',{});
    expect(() => service.updateDataSetUsingPATCH(null,{})).toThrowError('Required parameter dataSetId was null or undefined when calling updateDataSetUsingPATCH.');
    expect(() => service.updateDataSetUsingPATCH('1',null)).toThrowError('Required parameter dto was null or undefined when calling updateDataSetUsingPATCH.');
  });

});
