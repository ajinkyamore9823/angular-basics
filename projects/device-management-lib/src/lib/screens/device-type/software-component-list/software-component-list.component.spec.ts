import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { MatDialog } from '@angular/material/dialog';
import { FileParserService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { FileUploadRequestResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { SoftwareComponentListComponent } from './software-component-list.component';
import { Subscription } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

describe('SoftwareComponentListComponent', () => {
  let component: SoftwareComponentListComponent;
  let fixture: ComponentFixture<SoftwareComponentListComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const fileParserServiceStub = () => ({
      parseFileData: (fileList, arg) => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      getPersist: string => ({}),
      setSelectedModule: string => ({}),
      showToaster: (string, string1, eRROR) => ({})
    });
    const fileUploadRequestResourceServiceStub = () => ({
      createFlUpldReqUsingPOST: arg => ({ subscribe: f => f({}) }),
      createBackendJobEntryUsingPOST: (arg, deviceTypeId) => ({
        subscribe: f => f({})
      })
    });
    const routerStub = () => ({
      navigateByUrl: string => ({}),
      navigate: array => ({})
    });

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SoftwareComponentListComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: FileParserService, useFactory: fileParserServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: FileUploadRequestResourceService,
          useFactory: fileUploadRequestResourceServiceStub
        },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(SoftwareComponentListComponent);
    component = fixture.componentInstance;
    // fixture.detectChanges();
    component.selectedCustomerSubscription = new Subscription();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe');
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`loading has default value`, () => {
    expect(component.loading).toEqual(false);
  });

  it(`dataSource has default value`, () => {
    expect(component.dataSource).toEqual([]);
  });

  it(`isUploading has default value`, () => {
    expect(component.isUploading).toEqual(false);
  });

  it(`disableSaveBtn has default value`, () => {
    expect(component.disableSaveBtn).toEqual(false);
  });

  describe('cancleClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.cancleClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  
});
