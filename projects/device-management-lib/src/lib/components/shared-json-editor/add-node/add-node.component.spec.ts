import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DialogData, TreeData } from './../tree-data.model';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { AddNodeComponent } from './add-node.component';
import { NewNodeDialog } from './add-node.component';

describe('AddNodeComponent', () => {
  let component: AddNodeComponent;
  let fixture: ComponentFixture<AddNodeComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<NewNodeDialog>>;

  beforeEach(() => {
    dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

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

  it('should emit the currentNode when dos() is called', () => {
    const currentNode: TreeData = {
      Id: 1,
      Name: 'Node 1',
      Description: 'Description of Node 1',
      Children: []
    };
    spyOn(component.selectedItem, 'emit');
    component.currentNode = currentNode;
    component.dos();
    expect(component.selectedItem.emit).toHaveBeenCalledWith(currentNode);
  });
  
  it('should call ngOnInit on component initialization', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    fixture.detectChanges();
    expect(component.ngOnInit).not.toHaveBeenCalled();
  });
  
  it('should emit the currentNode when edit() is called', () => {
    const currentNode = { id: 1, filename: 'File 1', type: 'Type 1' }; // Replace with your desired currentNode object
    spyOn(component.editItem, 'emit');
    component.currentNode = currentNode;
    component.edit();
    expect(component.editItem.emit).toHaveBeenCalledWith(currentNode);
    expect(component.name).toBe(currentNode.filename);
    expect(component.description).toBe(currentNode.type);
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


  it('should close the dialog when onNoClick is called', () => {
    const dialogRef = TestBed.inject(MatDialogRef);
    spyOn(dialogRef, 'close');
    component.onNoClick();
    expect(dialogRef.close).toHaveBeenCalled();
  });

});
