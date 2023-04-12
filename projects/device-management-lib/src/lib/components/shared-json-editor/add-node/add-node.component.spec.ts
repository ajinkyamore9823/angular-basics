import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DialogData } from './../tree-data.model';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { AddNodeComponent } from './add-node.component';
import { NewNodeDialog } from './add-node.component';

describe('AddNodeComponent', () => {
  let component: AddNodeComponent;
  let fixture: ComponentFixture<AddNodeComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: (newNodeDialog, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: () => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [AddNodeComponent, NewNodeDialog],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        //{ provide: DialogData, useFactory: dialogDataStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub }
      ]
    });
    fixture = TestBed.createComponent(AddNodeComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  describe('openDialog', () => {
    it('makes expected calls', () => {
      const matDialogStub: MatDialog = fixture.debugElement.injector.get(
        MatDialog
      );
      spyOn(matDialogStub, 'open').and.callThrough();
      component.openDialog();
      expect(matDialogStub.open).toHaveBeenCalled();
    });
  });
});

describe('NewNodeDialog', () => {
  let component: NewNodeDialog;
  let fixture: ComponentFixture<NewNodeDialog>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: (newNodeDialog, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: () => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [AddNodeComponent, NewNodeDialog],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub }
      ]
    });
    fixture = TestBed.createComponent(NewNodeDialog);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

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
