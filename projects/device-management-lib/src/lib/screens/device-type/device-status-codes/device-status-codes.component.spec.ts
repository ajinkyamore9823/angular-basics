// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { NO_ERRORS_SCHEMA } from '@angular/core';
// import {
//   HttpClientTestingModule,
//   HttpTestingController
// } from '@angular/common/http/testing';
// import { MatDialog } from '@angular/material/dialog';
// import { Router } from '@angular/router';
// import { DeviceControllerService } from 'api-lib';
// import { DeviceTypeControllerService } from 'api-lib';
// import { ReferenceDataFilesControllerService } from 'api-lib';
// import { FileParserService } from 'common-lib';
// import { IntercomService } from 'common-lib';
// import { DeviceStatusCodesComponent } from './device-status-codes.component';

// xdescribe('DeviceStatusCodesComponent', () => {
//   let component: DeviceStatusCodesComponent;
//   let fixture: ComponentFixture<DeviceStatusCodesComponent>;

//   beforeEach(() => {
//     const matDialogStub = () => ({
//       open: (popupComponent, object) => ({
//         disableClose: {},
//         close: () => ({}),
//         afterClosed: () => ({ subscribe: f => f({}) })
//       })
//     });
//     const routerStub = () => ({
//       navigateByUrl: string => ({}),
//       navigate: array => ({})
//     });
//     const deviceControllerServiceStub = () => ({
//       createFilelUpldRequestUsingPOST: arg => ({ subscribe: f => f({}) })
//     });
//     const deviceTypeControllerServiceStub = () => ({});
//     const referenceDataFilesControllerServiceStub = () => ({
//       uploadReferenceDataFileUsingPOST: arg => ({ subscribe: f => f({}) }),
//       dumpReferenceDataFileIntoDatabaseUsingPOST: arg => ({
//         subscribe: f => f({})
//       })
//     });
//     const fileParserServiceStub = () => ({
//       parseFileData: (fileList, arg) => ({ subscribe: f => f({}) })
//     });
//     const intercomServiceStub = () => ({
//       getPersist: string => ({}),
//       setSelectedModule: string => ({}),
//       showToaster: (string, string1, eRROR) => ({})
//     });
//     TestBed.configureTestingModule({
//       imports: [HttpClientTestingModule],
//       schemas: [NO_ERRORS_SCHEMA],
//       declarations: [DeviceStatusCodesComponent],
//       providers: [
//         { provide: MatDialog, useFactory: matDialogStub },
//         { provide: Router, useFactory: routerStub },
//         {
//           provide: DeviceControllerService,
//           useFactory: deviceControllerServiceStub
//         },
//         {
//           provide: DeviceTypeControllerService,
//           useFactory: deviceTypeControllerServiceStub
//         },
//         {
//           provide: ReferenceDataFilesControllerService,
//           useFactory: referenceDataFilesControllerServiceStub
//         },
//         { provide: FileParserService, useFactory: fileParserServiceStub },
//         { provide: IntercomService, useFactory: intercomServiceStub }
//       ]
//     });
//     fixture = TestBed.createComponent(DeviceStatusCodesComponent);
//     component = fixture.componentInstance;
//   });

//   afterEach(() => {
//     fixture.destroy();
//   });

//   it('can load instance', () => {
//     expect(component).toBeTruthy();
//   });

//   it(`loading has default value`, () => {
//     expect(component.loading).toEqual(false);
//   });

//   // it(`displayedColumns has default value`, () => {
//   //   expect(component.displayedColumns).toEqual([
//   //     `Status Code`,
//   //     `Type`,
//   //     `Description`
//   //   ]);
//   //});

//   // it(`isUploading has default value`, () => {
//   //   expect(component.isUploading).toEqual(false);
//   // });

//   // it(`referenceDataFileType has default value`, () => {
//   //   expect(component.referenceDataFileType).toEqual(`device-status-code`);
//   // });

//   // describe('cancleClicked', () => {
//   //   it('makes expected calls', () => {
//   //     const routerStub: Router = fixture.debugElement.injector.get(Router);
//   //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
//   //     component.cancleClicked();
//   //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('createNewGroup', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'onUploadClicked').and.callThrough();
//   //     component.createNewGroup();
//   //     expect(component.onUploadClicked).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('ngOnInit', () => {
//   //   it('makes expected calls', () => {
//   //     const routerStub: Router = fixture.debugElement.injector.get(Router);
//   //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//   //       IntercomService
//   //     );
//   //     spyOn(routerStub, 'navigate').and.callThrough();
//   //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
//   //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
//   //     component.ngOnInit();
//   //     expect(routerStub.navigate).toHaveBeenCalled();
//   //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
//   //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('onUploadClicked', () => {
//   //   it('makes expected calls', () => {
//   //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
//   //       MatDialog
//   //     );
//   //     const fileParserServiceStub: FileParserService = fixture.debugElement.injector.get(
//   //       FileParserService
//   //     );
//   //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//   //       IntercomService
//   //     );
//   //     spyOn(component, 'checkProps').and.callThrough();
//   //     spyOn(component, 'process').and.callThrough();
//   //     spyOn(matDialogStub, 'open').and.callThrough();
//   //     spyOn(fileParserServiceStub, 'parseFileData').and.callThrough();
//   //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
//   //     component.onUploadClicked();
//   //     expect(component.checkProps).toHaveBeenCalled();
//   //     expect(component.process).toHaveBeenCalled();
//   //     expect(matDialogStub.open).toHaveBeenCalled();
//   //     expect(fileParserServiceStub.parseFileData).toHaveBeenCalled();
//   //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
//   //   });
//   // });

 
// });
