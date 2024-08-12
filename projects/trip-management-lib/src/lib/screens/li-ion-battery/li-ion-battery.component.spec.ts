import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LiIonBatteryComponent } from './li-ion-battery.component';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { BatteryRangeControllerService } from 'api-lib';
import { TranslateModule } from '@ngx-translate/core';
import { DataTransferService } from '../../service/data-transfer.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('LiIonBatteryComponent', () => {
  let component: LiIonBatteryComponent;
  let fixture: ComponentFixture<LiIonBatteryComponent>;
  let route: ActivatedRoute;
  let dataTransferService: DataTransferService;
  let router: Router;
  let batteryRangeControllerService: BatteryRangeControllerService;

  const routeMock = {
    paramMap: of(new Map())  // Mock parameter map without 'tab' value
  };

  const routerMock = {
    navigateByUrl: jasmine.createSpy('navigateByUrl'),
    navigate: jasmine.createSpy('navigate')
  };

  const batteryRangeControllerServiceMock = {
    getAllDataSetsUsingGET: jasmine.createSpy('getAllDataSetsUsingGET').and.returnValue(of({
      content: [
        { dataSetId: '1', title: 'Dataset 1', dateCreated: '2021-07-30' },
        { dataSetId: '2', title: 'Dataset 2', dateCreated: '2021-07-29' }
      ]
    }))
  };

  const dataTransferServiceMock = {
    setResetClick: jasmine.createSpy('setResetClick'),
    setSubmitClick: jasmine.createSpy('setSubmitClick')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LiIonBatteryComponent],
      imports: [TranslateModule.forRoot(), HttpClientTestingModule],
      providers: [
        { provide: ActivatedRoute, useValue: routeMock },
        { provide: Router, useValue: routerMock },
        { provide: BatteryRangeControllerService, useValue: batteryRangeControllerServiceMock },
        { provide: DataTransferService, useValue: dataTransferServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LiIonBatteryComponent);
    component = fixture.componentInstance;
    route = TestBed.inject(ActivatedRoute);
    dataTransferService = TestBed.inject(DataTransferService);
    router = TestBed.inject(Router);
    batteryRangeControllerService = TestBed.inject(BatteryRangeControllerService);

    // Mock localStorage
    spyOn(localStorage, 'getItem').and.callFake((key: string) => {
      if (key === 'selectedDataset_training') {
        return '2';
      }
      return null;
    });
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values and fetch datasets on init', () => {
    component.ngOnInit();

    expect(component.selectedAlgorithm).toBe('LI_ION_BATTERY');
    expect(component.activeSlide).toBe('DATA_SCIENCE.LI_ION_BATTERY.DATA_MANAGEMENT');
    expect(component.breadcrumb).toBe('Data Science > Li-ion Battery > Data Management');
    expect(batteryRangeControllerService.getAllDataSetsUsingGET).toHaveBeenCalledWith('LI_ION_BATTERY');
    expect(component.dataSetList.length).toBe(2);
  });

  it('should handle route parameters correctly', () => {
    // Create a new mock for the route with 'tab' parameter
    const routeWithTabMock = {
      paramMap: of(new Map([['tab', 'DATA_SCIENCE.LI_ION_BATTERY.MODEL_TRAINING']]))
    };

    // Reconfigure the test module with the new route mock
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      declarations: [LiIonBatteryComponent],
      imports: [TranslateModule.forRoot(), HttpClientTestingModule],
      providers: [
        { provide: ActivatedRoute, useValue: routeWithTabMock },
        { provide: Router, useValue: routerMock },
        { provide: BatteryRangeControllerService, useValue: batteryRangeControllerServiceMock },
        { provide: DataTransferService, useValue: dataTransferServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LiIonBatteryComponent);
    component = fixture.componentInstance;
    component.ngOnInit();

    expect(component.activeSlide).toBe('DATA_SCIENCE.LI_ION_BATTERY.MODEL_TRAINING');
    expect(component.breadcrumb).toBe('Data Science > Li-ion Battery > Model Training');
  });

  it('should update breadcrumb based on the selected tab', () => {
    component.setBreadCrumb('DATA_SCIENCE.LI_ION_BATTERY.DATA_MANAGEMENT');
    expect(component.breadcrumb).toBe('Data Science > Li-ion Battery > Data Management');

    component.setBreadCrumb('DATA_SCIENCE.LI_ION_BATTERY.MODEL_TRAINING');
    expect(component.breadcrumb).toBe('Data Science > Li-ion Battery > Model Training');

    component.setBreadCrumb('DATA_SCIENCE.LI_ION_BATTERY.PREDICTION');
    expect(component.breadcrumb).toBe('Data Science > Li-ion Battery > Predictions');

    component.setBreadCrumb('DATA_SCIENCE.LI_ION_BATTERY.STATUS');
    expect(component.breadcrumb).toBe('Data Science > Li-ion Battery > Status');
  });

  it('should navigate to add-data-sets page on navigateToAdd', () => {
    component.navigateToAdd();
    expect(router.navigateByUrl).toHaveBeenCalledWith('screens/data-science/add-data-sets/LI_ION_BATTERY');
  });

  it('should navigate to the correct tab on afterTabSelected', () => {
    component.afterTabSelected('DATA_SCIENCE.LI_ION_BATTERY.PREDICTION');
    expect(router.navigate).toHaveBeenCalledWith(['/screens/data-science/li-ion-battery/DATA_SCIENCE.LI_ION_BATTERY.PREDICTION']);
  });

  it('should call reset method on dataTransferService', () => {
    component.reset();
    expect(dataTransferService.setResetClick).toHaveBeenCalled();
  });

  it('should call submit method on dataTransferService', () => {
    component.submit();
    expect(dataTransferService.setSubmitClick).toHaveBeenCalled();
  });

  it('should update datasetId and selectedBatteryTitle on datasetChange', () => {
    const event = { datasetId: '2', selectedBatteryTitle: 'Dataset 2' };
    component.datasetChange(event);
    expect(component.datasetId).toBe('2');
    expect(component.selectedBatteryTitle).toBe('Dataset 2');
  });

  it('should fetch datasets and set datasetId and selectedBatteryTitle from localStorage', () => {
    component.getDataSets();

    expect(batteryRangeControllerService.getAllDataSetsUsingGET).toHaveBeenCalledWith('LI_ION_BATTERY');
    expect(component.dataSetList.length).toBe(2);
    expect(component.datasetId).toBe('2');
    expect(component.selectedBatteryTitle).toBe('Dataset 2');
  });
});
