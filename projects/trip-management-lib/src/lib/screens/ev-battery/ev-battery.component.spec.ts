import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { EvBatteryComponent } from './ev-battery.component';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

describe('EvBatteryComponent', () => {
  let component: EvBatteryComponent;
  let fixture: ComponentFixture<EvBatteryComponent>;
  let router: Router;

  const routeMock = {
    paramMap: of(new Map([['tab', 'DATA_SCIENCE.EV_RANGE_PREDECTION.DATA_MANAGEMENT']]))
  };

  const routerMock = {
    navigateByUrl: jasmine.createSpy('navigateByUrl'),
    navigate: jasmine.createSpy('navigate')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EvBatteryComponent ],
      imports: [
        TranslateModule.forRoot()
      ],
      providers: [
        { provide: ActivatedRoute, useValue: routeMock },
        { provide: Router, useValue: routerMock }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EvBatteryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    router = TestBed.inject(Router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set breadcrumb to Data Management for DATA_MANAGEMENT tab', () => {
    component.setBreadCrumb(component.DATA_MANAGEMENT);
    expect(component.breadcrumb).toBe('Data Science > EV Range Prediction > Data Management');
  });

  it('should set breadcrumb to Range Prediction for RANGE_PREDECTION tab', () => {
    component.setBreadCrumb(component.RANGE_PREDECTION);
    expect(component.breadcrumb).toBe('Data Science > EV Range Prediction > Range Prediction');
  });

  it('should navigate to add-data-sets when navigateToAdd is called', () => {
    component.selectedAlgorithm = 'EV_RANGE_PREDICTION';
    component.navigateToAdd();
    expect(router.navigateByUrl).toHaveBeenCalledWith('screens/data-science/add-data-sets/EV_RANGE_PREDICTION');
  });

  it('should navigate to battery-range-prediction when afterTabSelected is called', () => {
    const tab = 'someTab';
    component.afterTabSelected(tab);
    expect(router.navigate).toHaveBeenCalledWith([`/screens/data-science/battery-range-prediction/${tab}`]);
  });
});
