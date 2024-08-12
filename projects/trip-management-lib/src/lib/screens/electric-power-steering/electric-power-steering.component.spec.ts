import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ElectricPowerSteeringComponent } from './electric-power-steering.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { DataTransferService } from '../../service/data-transfer.service';
describe('ElectricPowerSteeringComponent', () => {
  let component: ElectricPowerSteeringComponent;
  let fixture: ComponentFixture<ElectricPowerSteeringComponent>;
  let router: Router;
  let dataTransferService: jasmine.SpyObj<DataTransferService>;
  
  beforeEach(async () => {
    const dataTransferServiceSpy = jasmine.createSpyObj('DataTransferService', ['setResetClick', 'setSubmitClick']);
    await TestBed.configureTestingModule({
      declarations: [ ElectricPowerSteeringComponent ],
      imports: [ RouterTestingModule, HttpClientModule, TranslateModule.forRoot() ],
      providers: [TranslateService,
        { provide: DataTransferService, useValue: dataTransferServiceSpy }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ElectricPowerSteeringComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    router = TestBed.inject(Router);
    dataTransferService = TestBed.inject(DataTransferService) as jasmine.SpyObj<DataTransferService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('setBreadCrumb', () => {
    it('should set breadcrumb to "Data Science > Electric Power Steering > Data Management" for tabDataManagement', () => {
      component.setBreadCrumb(component.tabDataManagement);
      expect(component.breadcrumb).toBe('Data Science > Electric Power Steering > Data Management');
    });

    it('should set breadcrumb to "Data Science > Electric Power Steering > Exploratory Data Analysis" for tabExploratoryAnalysis', () => {
      component.setBreadCrumb(component.tabExploratoryAnalysis);
      expect(component.breadcrumb).toBe('Data Science > Electric Power Steering > Exploratory Data Analysis');
    });

    it('should set breadcrumb to "Data Science > Electric Power Steering > Model Training" for tabModelTraining', () => {
      component.setBreadCrumb(component.tabModelTraining);
      expect(component.breadcrumb).toBe('Data Science > Electric Power Steering > Model Training');
    });

    it('should set breadcrumb to "Data Science > Electric Power Steering > Predictions" for tabPrediction', () => {
      component.setBreadCrumb(component.tabPrediction);
      expect(component.breadcrumb).toBe('Data Science > Electric Power Steering > Predictions');
    });

    it('should set breadcrumb to "Data Science > Electric Power Steering > Status" for tabStatus', () => {
      component.setBreadCrumb(component.tabStatus);
      expect(component.breadcrumb).toBe('Data Science > Electric Power Steering > Status');
    });

    it('should not change breadcrumb for unknown tab', () => {
      const initialBreadcrumb = component.breadcrumb;
      component.setBreadCrumb('unknownTab');
      expect(component.breadcrumb).toBe(initialBreadcrumb);
    });
  });

  describe('afterTabSelected', () => {
    it('should navigate to the correct URL based on the selected tab', () => {
      const navigateSpy = spyOn(router, 'navigate'); // Spy on router.navigate

      const selectedTab = 'data-management';
      component.afterTabSelected(selectedTab);

      expect(navigateSpy).toHaveBeenCalledWith([`/screens/data-science/electric-power-steering/${selectedTab}`]);
    });
  });

  describe('navigateToAdd', () => {
    it('should navigate to "/screens/data-science/eps-upload-data"', () => {
      const navigateSpy = spyOn(router, 'navigate'); // Spy on router.navigate

      component.navigateToAdd();

      expect(navigateSpy).toHaveBeenCalledWith(['/screens/data-science/eps-upload-data']);
    });
  });

  describe('datasetChange', () => {
    it('should update datasetId and selectedBatteryTitle', () => {
      const event = { datasetId: '123', selectedBatteryTitle: 'Battery A' };
      component.datasetChange(event);

      expect(component.datasetId).toBe('123');
      expect(component.selectedBatteryTitle).toBe('Battery A');
    });
  });


  describe('reset', () => {
    it('should call setResetClick on dataTransferService', () => {
      component.reset();

      expect(dataTransferService.setResetClick).toHaveBeenCalled();
    });
  });

  describe('submit', () => {
    it('should call setSubmitClick on dataTransferService', () => {
      component.submit();

      expect(dataTransferService.setSubmitClick).toHaveBeenCalled();
    });
  });
  
});
