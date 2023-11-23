import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';

import { ConfigTableComponent } from './config-table.component';
import { NO_ERRORS_SCHEMA,} from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { IntercomService } from 'common-lib';
import { data } from 'jquery';

describe('ConfigTableComponent', () => {
  let component: ConfigTableComponent;
  let fixture: ComponentFixture<ConfigTableComponent>;
  
  beforeEach(() => {
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ConfigTableComponent],
      imports : [MatDialogModule],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(ConfigTableComponent);
    component = fixture.componentInstance;
  });

  

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });

  // it('selectAllToggle', () => {
  //   spyOn(component , 'selectAllToggle').and.callThrough();
  //   component.selectedPackage = true ;
  //   component.selectAllToggle();
  //   expect(component.selectAllToggle).toHaveBeenCalled();
  // });

  // it('process', () => {
  //   spyOn(component , 'process').and.callThrough();
  //   typeof (component.openedElement = 'number');
  //   let data = {};
  //   component.process(data);
  //   expect(component.process).toHaveBeenCalled();
  // });

  // it('packageSelected', () => {
  //   spyOn(component , 'packageSelected').and.callThrough();
  //   data : {
  //     'activationTime'  "2022-11-30T07:29:00Z",
  //     contentFormat = "BINARY",
  //     contentType: "CONFIG",
  //     createdBy: "admin",
  //     createdOn: "2022-11-28T11:44:54.007583Z",
  //     cubicFileUrl: null,
  //     description: "Test",
  //     fileSize: null,
  //     fileType: "FULL",
  //     fileUrl: null,
  //     filename: "A-Demo-C3E-UpgradeSet-3.13.16-b41_master_ny.Bus_Validator.DeviceType-47.zip",
  //     packageDataId: 97,
  //     packageDataMetadata:{hardwareType: "47"},
  //     packageVersionId: 111,
  //     target: "DEVICE",
  //     targetType: "47",
  //     targetTypeId: 1,
  //     title: "A-Demo-C3E-UpgradeSet-3.13.16-b41_master_ny.Bus_Validator.DeviceType-47",
  //     updatedOn: "2022-11-28T11:44:54.007581Z",
  //     version: "1669635872463"
  //     }
  //   component.selectedPackageVersion = 1 ;
  //   component.packageSelected()
  //   expect(component).toBeTruthy();
  // });

  // it('ngOnChanges', () => {
  //   spyOn(component , 'ngOnChanges').and.callThrough();
  //   component.ngOnChanges(component.SimpleChanges);
  //   expect(component).toBeTruthy();
  // });

  // it('ngOnInit', () => {
  //   spyOn(component , 'ngOnInit').and.callThrough();
  //   typeof (component.openedElement = 'number');
  //   component.ngOnInit();
  //   expect(component.ngOnInit).toHaveBeenCalled();
  // });
});
