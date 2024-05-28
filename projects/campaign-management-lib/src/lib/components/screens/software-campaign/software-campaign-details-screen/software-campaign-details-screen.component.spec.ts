import { ComponentFixture, TestBed, tick, fakeAsync, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { SoftwareCampaignDetailsScreenComponent } from './software-campaign-details-screen.component';
import { HttpEvent, HttpResponse } from '@angular/common/http';
import { PauseCampaignRequestDTO } from 'api-lib/model/pauseCampaignRequestDTO';
import { AccountResourceService, BatchDetailResourceService, CampaignDataResourceService, DeviceUpdateResourceService, KdmServerResourceService, ManifestVersionResourceService, PauseCampaignRequestResourceService } from 'api-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('SoftwareCampaignDetailsScreenComponent', () => {
  let component: SoftwareCampaignDetailsScreenComponent;
  let fixture: ComponentFixture<SoftwareCampaignDetailsScreenComponent>;
  let router: Router;
  let activatedRoute: ActivatedRoute;
  let dialog: MatDialog;

  beforeEach(() => {

    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SoftwareCampaignDetailsScreenComponent],
      imports: [HttpClientTestingModule],  // Add HttpClientTestingModule to the imports
      providers: [
        BatchDetailResourceService,
        PauseCampaignRequestResourceService,
        AccountResourceService,
        DeviceUpdateResourceService,
        CampaignDataResourceService,
        KdmServerResourceService,
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => '1' } } },
        },
        {
          provide: Router,
          useClass: class {
            navigate = jasmine.createSpy('navigate');
          },
        },
        { provide: MatDialog, useValue: {} },
        // Add the mocked service provider
        { provide: ManifestVersionResourceService, useValue: {} },

      ],
    });

    fixture = TestBed.createComponent(SoftwareCampaignDetailsScreenComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    activatedRoute = TestBed.inject(ActivatedRoute);
    dialog = TestBed.inject(MatDialog);
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });

  // it('should call getAllCampaigns on ngOnInit', () => {
  //   spyOn(component, 'getAllCampaigns');
  //   component.ngOnInit();
  //   expect(component.getAllCampaigns).toHaveBeenCalled();
  // });

  // it('should call pauseCampaignRequestResourceService.pauseCampaignUsingPOST on pauseButtonClicked', fakeAsync(() => {
  //   const responseMock: PauseCampaignRequestDTO = { /* your mock data here */ };
  //   const httpEventMock: HttpEvent<PauseCampaignRequestDTO> = new HttpResponse({
  //     body: responseMock,
  //     status: 200,
  //     statusText: 'OK',
  //   });
  //   spyOn(component.pauseCampaignRequestResourceService, 'pauseCampaignUsingPOST').and.returnValue(of(httpEventMock));
  //   component.pauseButtonClicked({ data: { id: '1' } });
  //   tick();
  //   expect(component.pauseCampaignRequestResourceService.pauseCampaignUsingPOST).toHaveBeenCalled();
  // }));

  // it('should call unbindQueue and unsubscribeFromTopic on ngOnDestroy', () => {
  //   spyOn(component, 'unbindQueue');
  //   spyOn(component.webSocketService, 'unsubscribeFromTopic');

  //   component.ngOnDestroy();

  //   expect(component.unbindQueue).toHaveBeenCalled();
  //   expect(component.webSocketService.unsubscribeFromTopic).toHaveBeenCalled();
  // });

  // it('should call downloadPackage method and trigger link click', () => {
  //   const element = {
  //     DOWNLOAD: 'your-download-url'
  //   };
  //   const linkSpy = spyOn(document, 'createElement').and.callThrough();
  //   const bodySpy = spyOn(document.body, 'appendChild').and.callThrough();
  //   const clickSpy = spyOn(document.body, 'removeChild').and.callThrough();

  //   component.downloadPackage(element);

  //   expect(linkSpy).toHaveBeenCalled();
  //   expect(bodySpy).toHaveBeenCalledWith(jasmine.any(HTMLAnchorElement));
  //   expect(clickSpy).toHaveBeenCalledWith(jasmine.any(HTMLAnchorElement));
  // });

  // it('should set CURR_PAGE on afterPageSelected', () => {
  //   const page = 'your-test-page';
  
  //   component.afterPageSelected(page);
  
  //   expect(component.CURR_PAGE).toEqual(Number(page));
  // });
  
  // it('should navigate to "/screens/campaign-management/software-list" on onPrevClick', () => {
  //   const routerNavigateSpy = spyOn(component.router, 'navigateByUrl');

  //   component.onPrevClick();

  //   expect(routerNavigateSpy).toHaveBeenCalledWith('/screens/campaign-management/software-list');
  // });

 
});

