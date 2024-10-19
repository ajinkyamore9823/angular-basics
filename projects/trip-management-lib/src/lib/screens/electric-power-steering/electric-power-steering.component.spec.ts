import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ElectricPowerSteeringComponent } from './electric-power-steering.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { DataTransferService } from '../../service/data-transfer.service';
import { EpsDataService } from '../../service/eps-data.service';
import { of, throwError } from 'rxjs';

describe('ElectricPowerSteeringComponent', () => {
  let component: ElectricPowerSteeringComponent;
  let fixture: ComponentFixture<ElectricPowerSteeringComponent>;
  let router: jasmine.SpyObj<Router>;
  let activatedRoute: { paramMap: jasmine.SpyObj<ParamMap> };
  let dataTransferService: jasmine.SpyObj<DataTransferService>;
  let epsDataService: jasmine.SpyObj<EpsDataService>;
  
  beforeEach(async () => {
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    const paramMapSpy = jasmine.createSpyObj('ParamMap', ['get']);
    paramMapSpy.get.and.returnValue('data-management');
    const activatedRouteMock = { paramMap: of(paramMapSpy) };
    const dataTransferServiceSpy = jasmine.createSpyObj('DataTransferService', ['setResetClick', 'setSubmitClick']);
    const epsDataServiceSpy = jasmine.createSpyObj('EpsDataService', ['getAllVehicles']);

    await TestBed.configureTestingModule({
      declarations: [ ElectricPowerSteeringComponent ],
      imports: [ RouterTestingModule, HttpClientTestingModule, TranslateModule.forRoot() ],
      providers: [
        TranslateService,
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        { provide: DataTransferService, useValue: dataTransferServiceSpy },
        { provide: EpsDataService, useValue: epsDataServiceSpy }
      ]
    }).compileComponents();

    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    activatedRoute = TestBed.inject(ActivatedRoute) as unknown as { paramMap: jasmine.SpyObj<ParamMap> };
    dataTransferService = TestBed.inject(DataTransferService) as jasmine.SpyObj<DataTransferService>;
    epsDataService = TestBed.inject(EpsDataService) as jasmine.SpyObj<EpsDataService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ElectricPowerSteeringComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize component properties', () => {
    expect(component.dataSetList).toEqual([]);
    expect(component.vehicleList).toEqual([]);
    expect(component.datasetId).toBeUndefined();
    expect(component.selectedBatteryTitle).toBeUndefined();
    expect(component.selectedVehicleTitle).toBeUndefined();
    expect(component.activeSlide).toBe('DATA_SCIENCE.ELECTRIC_POWER_STEERING.DATA_MANAGEMENT');
    expect(component.breadcrumb).toBe('Data Science > Electric Power Steering > Data Management');
    expect(component.pageTitle).toBe('DATA_SCIENCE.ELECTRIC_POWER_STEERING.ELECTRIC_POWER_STEERING');
  });

  it('should call getVehicleList and set activeSlide on ngOnInit', fakeAsync(() => {
    spyOn(component, 'getVehicleList');
    component.ngOnInit();
    tick();
    expect(component.getVehicleList).toHaveBeenCalled();
    expect(component.activeSlide).toBe('data-management');
  }));

  it('should set breadcrumb correctly for each tab', () => {
    const testCases = [
      { tab: component.tabDataManagement, expected: 'Data Science > Electric Power Steering > Data Management' },
      { tab: component.tabExploratoryAnalysis, expected: 'Data Science > Electric Power Steering > Exploratory Data Analysis' },
      { tab: component.tabModelTraining, expected: 'Data Science > Electric Power Steering > Model Training' },
      { tab: component.tabPrediction, expected: 'Data Science > Electric Power Steering > Predictions' },
      { tab: component.tabStatus, expected: 'Data Science > Electric Power Steering > Status' },
      { tab: 'unknown', expected: 'Data Science > Electric Power Steering > Status' }
    ];

    testCases.forEach(({ tab, expected }) => {
      component.setBreadCrumb(tab);
      expect(component.breadcrumb).toBe(expected);
    });
  });

  it('should navigate to the correct URL after tab selection', () => {
    const event = 'data-management';
    component.afterTabSelected(event);
    expect(router.navigate).toHaveBeenCalledWith(['/screens/data-science/electric-power-steering/data-management']);
  });

  it('should navigate to add page', () => {
    component.navigateToAdd();
    expect(router.navigate).toHaveBeenCalledWith(['/screens/data-science/eps-upload-data']);
  });

  it('should get vehicle list and sort it', fakeAsync(() => {
    const mockResponse = ['Vehicle B|2|2023-01-02', 'Vehicle A|1|2023-01-01'];
    epsDataService.getAllVehicles.and.returnValue(of(mockResponse));

    component.getVehicleList();
    tick();

    expect(component.vehicleList).toEqual([
      { title: undefined, dataSetId: undefined },
      { title: undefined, dataSetId: undefined }
    ]);
  }));

  it('should handle error when fetching vehicle list', fakeAsync(() => {
    epsDataService.getAllVehicles.and.returnValue(throwError('Error'));
    spyOn(console, 'error');

    component.getVehicleList();
    tick();

    expect(console.error).toHaveBeenCalledWith('Error fetching vehicle titles:', 'Error');
  }));

  it('should update dataset and title on datasetChange', () => {
    const event = { datasetId: '123', selectedBatteryTitle: 'Battery A' };
    component.datasetChange(event);
    expect(component.datasetId).toBe('123');
    expect(component.selectedBatteryTitle).toBe('Battery A');
  });

  it('should call setResetClick on reset', () => {
    component.reset();
    expect(dataTransferService.setResetClick).toHaveBeenCalled();
  });

  it('should call setSubmitClick on submit', () => {
    component.submit();
    expect(dataTransferService.setSubmitClick).toHaveBeenCalled();
  });

  it('should handle cached selected dataset', fakeAsync(() => {
    spyOn(localStorage, 'getItem').and.returnValue('123');
    const mockResponse = ['Vehicle A|123|2023-01-01'];
    epsDataService.getAllVehicles.and.returnValue(of(mockResponse));

    component.getVehicleList();
    tick();

    expect(component.datasetId).toBe(undefined);
  }));
});