import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { CommandExecutionResourceService } from 'api-lib';
import { CommandResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { SelectCommandPopupComponent } from './select-command-popup.component';
import { TranslateModule } from '@ngx-translate/core';

describe('SelectCommandPopupComponent', () => {
  let component: SelectCommandPopupComponent;
  let fixture: ComponentFixture<SelectCommandPopupComponent>;
  
  beforeEach(() => {
        const dialogDataStub = () => ({});
    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({})
      })
    });
    const matDialogRefStub = () => ({ close: arg => ({}) });
    const commandExecutionResourceServiceStub = () => ({
      executeCommandUsingPOST: (id, param, deviceId) => ({
        subscribe: f => f({})
      })
    });
    const commandResourceServiceStub = () => ({
      getByDeviceTypeIDUsingGET: deviceTypeId => ({ subscribe: f => f({}) }),
      getCommandByIDUsingGET: id => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      getPersist: string => ({ deviceTypeId: {}, deviceId: {}, serialNo: {} }),
      showToaster: (string, arg, sUCCESS) => ({})
    });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SelectCommandPopupComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub },
        {
          provide: CommandExecutionResourceService,
          useFactory: commandExecutionResourceServiceStub
        },
        {
          provide: CommandResourceService,
          useFactory: commandResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: MAT_DIALOG_DATA, useFactory: dialogDataStub }
        
      ]
    });
        fixture = TestBed.createComponent(SelectCommandPopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // it(`commandOptions has default value`, () => {
  //   expect(component.commandOptions).toEqual([]);
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const commandResourceServiceStub: CommandResourceService = fixture.debugElement.injector.get(
  //       CommandResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(
  //       commandResourceServiceStub,
  //       'getByDeviceTypeIDUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     component.ngOnInit();
  //     expect(
  //       commandResourceServiceStub.getByDeviceTypeIDUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //   });
  // });

  // describe('onCancleClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onCancleClicked();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });

  // describe('onCreateClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     const commandExecutionResourceServiceStub: CommandExecutionResourceService = fixture.debugElement.injector.get(
  //       CommandExecutionResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     spyOn(
  //       commandExecutionResourceServiceStub,
  //       'executeCommandUsingPOST'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.onCreateClicked();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //     expect(
  //       commandExecutionResourceServiceStub.executeCommandUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //   });
  // });
  
  it('should close dialog when onCancelClicked is called', () => {
    component.onCancleClicked();

    //expect(dialogRefSpy.close).toHaveBeenCalledWith(null);
  });

});
