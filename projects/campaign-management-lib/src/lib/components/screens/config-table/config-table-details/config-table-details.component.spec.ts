import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { PackageDataResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ContentDataMappingResourceService } from 'api-lib';
import { ConfigTableDetailsComponent } from './config-table-details.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}

class MockTranslateService {
  instant(key: string): string {
    const translations = {
      'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.NAME': 'Name',
      'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.TARGET_DEVICE_TYPE': 'Target Device Type',
      'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.EFFECTIVE_DATE': 'Effective Date',
      'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CONFIG_TABLE_DETAILS.CREATED_BY': 'Created By',
    };
    return translations[key] || key;
  }
}

describe('ConfigTableDetailsComponent', () => {
  let component: ConfigTableDetailsComponent;
  let fixture: ComponentFixture<ConfigTableDetailsComponent>;

  beforeEach(() => {
    const activatedRouteStub = () => ({
      queryParams: { subscribe: f => f({}) }
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const packageDataResourceServiceStub = () => ({});
    const packageVersionResourceServiceStub = () => ({});
    const intercomServiceStub = () => ({
      getPersist: string => ({ Name: {} }),
      setSelectedModule: string => ({})
    });
    const contentDataMappingResourceServiceStub = () => ({
      getAllContentVersionByPackageVersionIdUsingGET: id => ({
        subscribe: f => f({})
      })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ConfigTableDetailsComponent],
      imports: [
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useFactory: HttpLoaderFactory,
            deps: [HttpClient]
          }
        })
      ],
      providers: [
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: PackageDataResourceService,
          useFactory: packageDataResourceServiceStub
        },
        {
          provide: PackageVersionResourceService,
          useFactory: packageVersionResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: ContentDataMappingResourceService,
          useFactory: contentDataMappingResourceServiceStub
        },
        { provide: TranslateService, useClass: MockTranslateService }
      ]
    });
    fixture = TestBed.createComponent(ConfigTableDetailsComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`innerDisplayedColumns has default value`, () => {
    expect(component.innerDisplayedColumns).toEqual([
      `Table File Name`,
      `Version Nubmer`
    ]);
  });

  it(`displayedColumns has default value`, () => {
    const translateService: TranslateService = TestBed.inject(TranslateService);
    const translatedColumns = component.displayedColumns.map(key => translateService.instant(key));
    expect(translatedColumns).toEqual([
      'Name',
      'Target Device Type',
      'Effective Date',
      'Created By'
    ]);
  });

  it(`innerDataSource has default value`, () => {
    expect(component.innerDataSource).toEqual([]);
  });

  it(`breadHeight has default value`, () => {
    expect(component.breadHeight).toEqual(0);
  });

  it('should set the id correctly from queryParams', () => {
    expect(component.id).toBeUndefined();
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'getContentData').and.callThrough();
  //     spyOn(component, 'getPackageData').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.getContentData).toHaveBeenCalled();
  //     expect(component.getPackageData).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //   });
  // });

  describe('onPackageClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onPackageClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('getPackageData', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      component.getPackageData();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
    });
  });

  // describe('getContentData', () => {
  //   it('makes expected calls', () => {
  //     const contentDataMappingResourceServiceStub: ContentDataMappingResourceService = fixture.debugElement.injector.get(
  //       ContentDataMappingResourceService
  //     );
  //     spyOn(
  //       contentDataMappingResourceServiceStub,
  //       'getAllContentVersionByPackageVersionIdUsingGET'
  //     ).and.callThrough();
  //     component.getContentData();
  //     expect(
  //       contentDataMappingResourceServiceStub.getAllContentVersionByPackageVersionIdUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });
});
