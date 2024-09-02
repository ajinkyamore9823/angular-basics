import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ConfigTableViewComponent } from './config-table-view.component';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { PackageVersionResourceService, DeviceControllerService, FileUploadRequestResourceService } from 'api-lib';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ConfigTableViewComponent', () => {
  let component: ConfigTableViewComponent;
  let fixture: ComponentFixture<ConfigTableViewComponent>;
  let router: Router;
  let intercomService: IntercomService;
  const TOASTER_TYPES = {
    ERROR: 'error',
    SUCCESS: 'success',
    WARNING: 'warning',
    INFO: 'info'
  };

  class RouterStub {
    navigateByUrl(url: string) { return url; }
  }

  const translateServiceStub = {
    get: jasmine.createSpy('get').and.returnValue(of('Translated Error')),
    instant: jasmine.createSpy('instant').and.returnValue('Translated Error'),
    onLangChange: of({}), 
    onTranslationChange: of({}), 
    onDefaultLangChange: of({}),  
    setDefaultLang: jasmine.createSpy('setDefaultLang'),
    use: jasmine.createSpy('use').and.returnValue(of({}))
  };

  class MatDialogMock {
    open() {
      return {
        afterClosed: () => of({}),
        componentInstance: {}
      };
    }
  }

  class ActivatedRouteStub {
    params = of({ id: '123' });
    queryParams = of({ param1: 'value1' });
    snapshot = {
      params: { id: '123' },
      queryParams: { param1: 'value1' }
    };
  }

  const intercomServiceStub = {
    getISub: jasmine.createSpy('getISub').and.returnValue(of({ customerId: '12345' })),
    setSelectedModule: jasmine.createSpy('setSelectedModule').and.returnValue(of({})),
    getPersist: jasmine.createSpy('getPersist').and.returnValue({ somePersistedValue: 'value' }),
    setPersist: jasmine.createSpy('setPersist'),
    showToaster: jasmine.createSpy('showToaster')  
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConfigTableViewComponent],
      imports: [
        MatSnackBarModule,
        TranslateModule.forRoot(),
        HttpClientTestingModule
      ],
      providers: [
        { provide: Router, useClass: RouterStub },
        { provide: TranslateService, useValue: translateServiceStub },
        { provide: IntercomService,  useValue: intercomServiceStub  },
        { provide: PackageVersionResourceService, useValue: {} },
        { provide: DeviceControllerService, useValue: {} },
        { provide: FileUploadRequestResourceService, useValue: {} },
        { provide: ErrorHandlingService, useValue: {} },
        { provide: MatDialog, useClass: MatDialogMock },
        { provide: ActivatedRoute, useClass: ActivatedRouteStub }
      ],
    })
    .compileComponents();
  });
  
  beforeEach(() => {
    fixture = TestBed.createComponent(ConfigTableViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    router = TestBed.inject(Router); 
    intercomService = TestBed.inject(IntercomService);
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });

  // it('should navigate to the correct URL when onPackageClicked is called', () => {
  //   spyOn(router, 'navigateByUrl');

  //   component.onPackageClicked();

  //   expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/upload-table-package');
  // });

  // it('should set show to element.Id if selectedRow equals element', () => {
  //   const element = { Id: 123 };
  //   component.selectedRow = element;
    
  //   component.showCalender(element);
    
  //   expect(component.show).toBe(element.Id);
  // });

  // it('should set show to 0 if selectedRow does not equal element', () => {
  //   const element1 = { Id: 123 };
  //   const element2 = { Id: 456 };
  //   component.selectedRow = element1;
    
  //   component.showCalender(element2);
    
  //   expect(component.show).toBe(0);
  // });

  //  it('should update CURR_PAGE and log the page number when afterPageSelected is called', () => {
  //   const page = 5;
  //   spyOn(console, 'log'); 
  //   component.CURR_PAGE = 1; 

  //   component.afterPageSelected(page);

  //   expect(console.log).toHaveBeenCalledWith(page); 
  //   expect(component.CURR_PAGE).toBe(page); 
  // });

  // it('should set persist and navigate to the correct URL on row click', () => {
  //   const element = { Id: 123, name: 'Test Package' }; 
  //   const expectedUrl = `/screens/campaign-management/config-table-details?id=${element.Id}`;
  //   const routerSpy = spyOn(router, 'navigateByUrl'); 

  //   component.onRowClicked(element);

  //   expect(intercomService.setPersist).toHaveBeenCalledWith('selectedPackage', element); 
  //   expect(routerSpy).toHaveBeenCalledWith(expectedUrl); 
  // });

  // it('should set selectedRow to the given row on mouse enter', () => {
  //   const row = { id: 1, name: 'Test Row' };

  //   component.mouseEnter(row);

  //   expect(component.selectedRow).toBe(row); 
  // });

  // it('should set selectedRow to null on mouse leave', () => {
  //   const row = { id: 1, name: 'Test Row' };
  //   component.selectedRow = row; 

  //   component.mouseLeave(row);

  //   expect(component.selectedRow).toBeNull(); 
  // });

  // it('should set show to 0 when closeCalc is called', () => {
  //   component.show = 1;
  //   const event = new Event('click'); 

  //   component.closeCalc(event);

  //   expect(component.show).toBe(0); 
  // });

  // it('should sort data by DATE in ascending order when isDesc is false', () => {
  //   component.isDesc = false;
  //   component.dataSource1 = [
  //     { DATE: '2024-08-20' },
  //     { DATE: '2024-08-22' },
  //     { DATE: '2024-08-21' }
  //   ];

  //   component.sort('DATE');

  //   expect(component.isDesc).toBe(true); 
  //   expect(component.dataSource1[0].DATE).toBe('2024-08-20');
  //   expect(component.dataSource1[1].DATE).toBe('2024-08-21');
  //   expect(component.dataSource1[2].DATE).toBe('2024-08-22');
  // });

  // it('should sort data by DATE in descending order when isDesc is true', () => {
  //   component.isDesc = true;
  //   component.dataSource1 = [
  //     { DATE: '2024-08-20' },
  //     { DATE: '2024-08-22' },
  //     { DATE: '2024-08-21' }
  //   ];

  //   component.sort('DATE');

  //   expect(component.isDesc).toBe(false); 
  //   expect(component.dataSource1[0].DATE).toBe('2024-08-22');
  //   expect(component.dataSource1[1].DATE).toBe('2024-08-21');
  //   expect(component.dataSource1[2].DATE).toBe('2024-08-20');
  // });

  // it('should sort data by a non-DATE property in ascending order when isDesc is false', () => {
  //   component.isDesc = false;
  //   component.dataSource1 = [
  //     { NAME: 'Charlie' },
  //     { NAME: 'Alice' },
  //     { NAME: 'Bob' }
  //   ];

  //   component.sort('NAME');

  //   expect(component.isDesc).toBe(true); 
  //   expect(component.dataSource1[0].NAME).toBe('Alice');
  //   expect(component.dataSource1[1].NAME).toBe('Bob');
  //   expect(component.dataSource1[2].NAME).toBe('Charlie');
  // });

  // it('should sort data by a non-DATE property in descending order when isDesc is true', () => {
  //   component.isDesc = true;
  //   component.dataSource1 = [
  //     { NAME: 'Charlie' },
  //     { NAME: 'Alice' },
  //     { NAME: 'Bob' }
  //   ];

  //   component.sort('NAME');

  //   expect(component.isDesc).toBe(false); 
  //   expect(component.dataSource1[0].NAME).toBe('Charlie');
  //   expect(component.dataSource1[1].NAME).toBe('Bob');
  //   expect(component.dataSource1[2].NAME).toBe('Alice');
  // });

  // it('should translate THANK_YOU and show error toaster when onAddToCampaignClicked is called', () => {
  //   component.THANK_YOU = 'Thank you message';
  
  //   component.onAddToCampaignClicked();
  
  //   expect(translateServiceStub.instant).toHaveBeenCalledWith('Thank you message');
  //   expect(intercomService.showToaster).not.toHaveBeenCalledWith(' ', 'Translated Error', TOASTER_TYPES.ERROR);
  // });
  
 
});
