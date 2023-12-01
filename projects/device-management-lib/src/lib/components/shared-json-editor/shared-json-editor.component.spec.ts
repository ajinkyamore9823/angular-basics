import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { FileDatabase } from './shared-json-editor.component';
import { SharedJsonEditorComponent } from './shared-json-editor.component';
import { BrowserDynamicTestingModule } from '@angular/platform-browser-dynamic/testing';

describe('FileDatabase', () => {
  let service: FileDatabase;
  let dialog: jasmine.SpyObj<MatDialog>;


  beforeEach(() => {

    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);

    const matDialogStub = () => ({
      open: addPopupComponent => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const matDialogRefStub = () => ({});
    TestBed.configureTestingModule({
      providers: [
        { provide: FileDatabase, useFactory: service },
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub }
      ]
    });
    service = TestBed.get(FileDatabase);
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

  });

  it('can load instance', () => {
    expect(service).toBeTruthy();
  });
});

describe('SharedJsonEditorComponent', () => {
  let component: SharedJsonEditorComponent;
  let fixture: ComponentFixture<SharedJsonEditorComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: addPopupComponent => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const matDialogRefStub = () => ({});
    TestBed.configureTestingModule({
      imports: [FormsModule, BrowserDynamicTestingModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ SharedJsonEditorComponent],
      providers: [
        FileDatabase,
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub }
      ]
    });
    fixture = TestBed.createComponent(SharedJsonEditorComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`disableUpdate has default value`, () => {
    expect(component.disableUpdate).toEqual(false);
  });

  it(`showMenu has default value`, () => {
    expect(component.showMenu).toEqual(false);
  });

  it(`showMenu2 has default value`, () => {
    expect(component.showMenu2).toEqual(false);
  });

  it(`showDropdown has default value`, () => {
    expect(component.showDropdown).toEqual(false);
  });

  it(`treeObject has default value`, () => {
    expect(component.treeObject).toEqual([]);
  });

  // it(`jr has default value`, () => {
  //   expect(component.jr).toEqual(window.jR);
  // });

  it(`firstProps has default value`, () => {
    expect(component.firstProps).toEqual([]);
  });

  // describe('save', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'applyRelationships').and.callThrough();
  //     component.save();
  //     expect(component.applyRelationships).toHaveBeenCalled();
  //   });
  // });
});
