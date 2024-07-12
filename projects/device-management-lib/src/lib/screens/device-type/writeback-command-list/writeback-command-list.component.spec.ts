import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import { CommandResourceService } from 'api-lib';
import { FileParserService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { WritebackCommandListComponent } from './writeback-command-list.component';
import { TranslateModule } from '@ngx-translate/core';

describe('WritebackCommandListComponent', () => {
  let component: WritebackCommandListComponent;
  let fixture: ComponentFixture<WritebackCommandListComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const routerStub = () => ({
      navigateByUrl: string => ({}),
      navigate: array => ({})
    });
    const deviceTypeControllerServiceStub = () => ({
      mapWriteBackCommandsToDeviceTypeUsingPOST: (deviceTypeId, z) => ({
        subscribe: f => f({})
      })
    });
    const commandResourceServiceStub = () => ({
      createAllCommandUsingPOST: (deviceTypeId, wbcommands) => ({
        subscribe: f => f({})
      })
    });
    const fileParserServiceStub = () => ({
      parseFileData: (fileList, arg) => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      setSelectedModule: string => ({}),
      getPersist: string => ({}),
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, selectedDevice) => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports:[TranslateModule.forRoot()],
      declarations: [WritebackCommandListComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        {
          provide: CommandResourceService,
          useFactory: commandResourceServiceStub
        },
        { provide: FileParserService, useFactory: fileParserServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(WritebackCommandListComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`loading has default value`, () => {
    expect(component.loading).toEqual(false);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `Target Type`,
      `Command`,
      `Description`,
      `Parameter Count`
    ]);
  });

  describe('cancleClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.cancleClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('createNewGroup', () => {
    it('makes expected calls', () => {
      spyOn(component, 'onUploadClicked').and.callThrough();
      component.createNewGroup();
      expect(component.onUploadClicked).toHaveBeenCalled();
    });
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(routerStub, 'navigate').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     // component.ngOnInit();
  //     expect(routerStub.navigate).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //   });
  // });

  // describe('onUploadClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     const fileParserServiceStub: FileParserService = fixture.debugElement.injector.get(
  //       FileParserService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'checkProps').and.callThrough();
  //     spyOn(component, 'checkDeviceType').and.callThrough();
  //     spyOn(component, 'process').and.callThrough();
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     spyOn(fileParserServiceStub, 'parseFileData').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.onUploadClicked();
  //     expect(component.checkProps).toHaveBeenCalled();
  //     expect(component.checkDeviceType).toHaveBeenCalled();
  //     expect(component.process).toHaveBeenCalled();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //     expect(fileParserServiceStub.parseFileData).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //   });
  // });
});
