import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { PackageDataResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ContentDataMappingResourceService } from 'api-lib';
import { PackagesDetailsComponent } from './packages-details.component';
import { MatTableDataSource } from '@angular/material/table';
import { of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

describe('PackagesDetailsComponent', () => {
  let component: PackagesDetailsComponent;
  let fixture: ComponentFixture<PackagesDetailsComponent>;
  let contentDataMappingResourceService:any;

  beforeEach(() => {
    const activatedRouteStub = () => ({
      snapshot: { paramMap: { get: () => ({}) } }
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const packageDataResourceServiceStub = () => ({});
    const packageVersionResourceServiceStub = () => ({});
    const intercomServiceStub = () => ({
      setSelectedModule: string => ({}),
      getPersist: string => ({ Name: {}, Description: {} })
    });
    const contentDataMappingResourceServiceStub = () => ({
      getAllContentVersionByPackageVersionIdUsingGET: id => ({
        subscribe: f =>f({})
      })
    });
    contentDataMappingResourceService = {
      getAllContentVersionByPackageVersionIdUsingGET: jasmine.createSpy('getAllContentVersionByPackageVersionIdUsingGET').and.returnValue(
        of({
          content: [
            { fileName: 'File 1', version: 1 },
            { fileName: 'File 2', version: 2 },
            { fileName: 'File 3', version: 3 }
          ]
        })
      )
    };
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports:[TranslateModule.forRoot()],
      declarations: [PackagesDetailsComponent],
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
        }
      ]
    });
    fixture = TestBed.createComponent(PackagesDetailsComponent);
    component = fixture.componentInstance;
    component['contentDataMappingResourceService'] = contentDataMappingResourceService;
    component.dataSource = new MatTableDataSource([
      {
        'COMPONENT FILE NAME': 'Initial File',
        'VERSION NUMBER': 0,
        children: []
      }
    ]);
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`innerDisplayedColumns has default value`, () => {
    expect(component.innerDisplayedColumns).toEqual([
      `Component File Name`,
      `Version No.`
    ]);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `Name`,
      `Description`,
      `Target Device`,
      `Effective Date`,
      `Upload Information`
    ]);
  });

  it(`innerDataSource has default value`, () => {
    expect(component.innerDataSource).toEqual([]);
  });

  it(`breadHeight has default value`, () => {
    expect(component.breadHeight).toEqual(0);
  });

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

  it('should initialize properties and call other methods', () => {
    spyOn(component, 'getContentData');
    spyOn(component, 'getPackageData');
    spyOn(component.intercom, 'setSelectedModule');
    spyOn(component.intercom, 'getPersist').and.returnValue('sample-bread-height');
    component.ngOnInit();
    expect(component.id).toBeTruthy('sample-id');
    expect(component.breadHeight).toBeTruthy();
    expect(component.getContentData).toHaveBeenCalled();
    expect(component.getPackageData).toHaveBeenCalled();
    expect(component.intercom.setSelectedModule).toHaveBeenCalledWith('software-mgmt');
    expect(component.intercom.getPersist).toHaveBeenCalledWith('breadHeight');
  });

  it('should retrieve content data and update the dataSource', () => {
    // Call the getContentData method
    component.getContentData();

    // Expect the contentDataMappingResourceService.getAllContentVersionByPackageVersionIdUsingGET method to have been called
    expect(component['contentDataMappingResourceService'].getAllContentVersionByPackageVersionIdUsingGET).toHaveBeenCalled();

    // Expect the dataSource to be updated with the new data
    expect(component.dataSource.data).toBeTruthy([
      {
        'COMPONENT FILE NAME': 'Initial File',
        'VERSION NUMBER': 0,
        children: [
          { 'COMPONENT FILE NAME': 'File 1', 'VERSION NUMBER': 1 },
          { 'COMPONENT FILE NAME': 'File 2', 'VERSION NUMBER': 2 },
          { 'COMPONENT FILE NAME': 'File 3', 'VERSION NUMBER': 3 }
        ]
      }
    ]);
  });
});