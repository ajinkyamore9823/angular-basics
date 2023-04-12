import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DialogData } from './../tree-data.model';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { NodePopupComponent } from './node-popup.component';
import { AddNodeDialog } from './node-popup.component';

describe('NodePopupComponent', () => {
  let component: NodePopupComponent;
  let fixture: ComponentFixture<NodePopupComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: (addNodeDialog, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: () => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NodePopupComponent, AddNodeDialog],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        //{ provide: DialogData, useFactory: dialogDataStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub }
      ]
    });
    fixture = TestBed.createComponent(NodePopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // it(`nodeTypOptions has default value`, () => {
  //   expect(component.nodeTypOptions).toEqual([,]);
  // });

  it(`showMenu has default value`, () => {
    expect(component.showMenu).toEqual(false);
  });

  it(`selectedPackageVersion has default value`, () => {
    expect(component.selectedPackageVersion).toEqual(`keyvalue`);
  });

  it(`keyvalue has default value`, () => {
    expect(component.keyvalue).toEqual(`keyvalue`);
  });

  it(`objectkey has default value`, () => {
    expect(component.objectkey).toEqual(`object`);
  });

  describe('ngOnChanges', () => {
    it('makes expected calls', () => {
      const simpleChangesStub: SimpleChanges = <any>{};
      spyOn(component, 'openDialog').and.callThrough();
      component.ngOnChanges(simpleChangesStub);
      expect(component.openDialog).toHaveBeenCalled();
    });
  });
});

describe('AddNodeDialog', () => {
  let component: AddNodeDialog;
  let fixture: ComponentFixture<AddNodeDialog>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: (addNodeDialog, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: () => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule,],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NodePopupComponent, AddNodeDialog],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub }
      ]
    });
    fixture = TestBed.createComponent(AddNodeDialog);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // it(`nodeTypOptions has default value`, () => {
  //   expect(component.nodeTypOptions).toEqual([,]);
  // });

  // it(`showMenu has default value`, () => {
  //   expect(component.showMenu).toEqual(false);
  // });

  // it(`selectedType has default value`, () => {
  //   expect(component.selectedType).toEqual(`keyvalue`);
  // });

  // it(`keyvalue has default value`, () => {
  //   expect(component.keyvalue).toEqual(`keyvalue`);
  // });

  // it(`objectkey has default value`, () => {
  //   expect(component.objectkey).toEqual(`object`);
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'open').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.open).toHaveBeenCalled();
  //   });
  // });

  // describe('onNoClick', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onNoClick();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });
});
