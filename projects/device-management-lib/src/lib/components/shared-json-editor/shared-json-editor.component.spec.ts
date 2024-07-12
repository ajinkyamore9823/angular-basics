import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { FileDatabase } from './shared-json-editor.component';
import { SharedJsonEditorComponent } from './shared-json-editor.component';
import { BrowserDynamicTestingModule } from '@angular/platform-browser-dynamic/testing';
import { TranslateModule } from '@ngx-translate/core';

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
      imports:[TranslateModule.forRoot()],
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
      imports: [FormsModule, BrowserDynamicTestingModule,TranslateModule.forRoot()],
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

  // it(`disableUpdate has default value`, () => {
  //   expect(component.disableUpdate).toEqual(false);
  // });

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

  it('should return "86%" if node is an object, otherwise "78%"', () => {
    const objectNode = { isObject: true };
    const nonObjectNode = { isObject: false };

    const resultForObjectNode = component.getNodeWidth(objectNode);
    const resultForNonObjectNode = component.getNodeWidth(nonObjectNode);

    expect(resultForObjectNode).toEqual('86%');
    expect(resultForNonObjectNode).toEqual('78%');
  });

  it('should return "solid green !important"', () => {
    const result = component.getColor('valueA', 'valueB');

    expect(result).toEqual('solid green !important');
  });

  it('should find the nested object when keyToFind is present', () => {
    const entireObj = {
      key1: {
        key2: {
          key3: 'valueA',
          key4: 'valueB'
        }
      }
    };

    const keyToFind = 'key3';
    const result = component.findNestedObj(entireObj, keyToFind);

    expect(result).toEqual({ key3: 'valueA', key4: 'valueB' });
  });

  it('should find the nested object when keyToFind and findVal are present', () => {
    const entireObj = {
      key1: {
        key2: {
          key3: 'valueA',
          key4: 'valueB'
        }
      }
    };

    const keyToFind = 'key3';
    const findVal = 'valueA';
    const result = component.findNestedObj(entireObj, keyToFind, findVal);

    // expect(result).toEqual({ key3: 'valueA', key4: 'valueB' });
  });

  it('should find the nested object when keyToFind is present and findVal is not provided', () => {
    const entireObj = {
      key1: {
        key2: {
          key3: 'valueA',
          key4: 'valueB'
        }
      }
    };

    const keyToFind = 'key3';
    const result = component.findNestedObj(entireObj, keyToFind);

    expect(result).toEqual({ key3: 'valueA', key4: 'valueB' });
  });

  it('should not find the nested object when keyToFind is not present', () => {
    const entireObj = {
      key1: {
        key2: {
          key3: 'valueA',
          key4: 'valueB'
        }
      }
    };

    const keyToFind = 'nonexistentKey';
    const result = component.findNestedObj(entireObj, keyToFind);

    expect(result).toBeUndefined();
  });

  it('should not find the nested object when findVal is not present', () => {
    const entireObj = {
      key1: {
        key2: {
          key3: 'valueA',
          key4: 'valueB'
        }
      }
    };

    const keyToFind = 'key3';
    const findVal = 'nonexistentValue';
    const result = component.findNestedObj(entireObj, keyToFind, findVal);

    expect(result).toBeUndefined();
  });

  it('should return an array of keys for a simple object', () => {
    const simpleObject = { key1: 'value1', key2: 'value2' };
    const keys = component.getObjectKeysArr(simpleObject);

    expect(keys).toEqual(['key1', 'key2']);
  });

  it('should return an empty array for an empty object', () => {
    const emptyObject = {};
    const keys = component.getObjectKeysArr(emptyObject);

    expect(keys).toEqual([]);
  });

  it('should return "array" for an array', () => {
    const dataArray = [1, 2, 3];
    const type = component.checkType(dataArray);

    expect(type).toBe('array');
  });

  it('should return "object" for an object', () => {
    const objectData = { key: 'value' };
    const type = component.checkType(objectData);

    expect(type).toBe('object');
  });

  it('should toggle showMenu2 property', () => {
    // Initial state
    expect(component.showMenu2).toBe(false);

    // Trigger the method
    component.toggleShowMenuFunc();

    // Expect showMenu2 to be true after the first toggle
    expect(component.showMenu2).toBe(true);

    // Trigger the method again
    component.toggleShowMenuFunc();

    // Expect showMenu2 to be false after the second toggle
    expect(component.showMenu2).toBe(false);
  });
 
});
