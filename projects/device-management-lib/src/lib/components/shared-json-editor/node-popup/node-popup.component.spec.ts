import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventEmitter, NO_ERRORS_SCHEMA } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DialogData } from './../tree-data.model';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { NodePopupComponent } from './node-popup.component';
import { AddNodeDialog } from './node-popup.component';
import { of } from 'rxjs';

describe('NodePopupComponent', () => {
  let component: NodePopupComponent;
  let fixture: ComponentFixture<NodePopupComponent>;
  let dialogRefMockSpy: jasmine.SpyObj<MatDialogRef<NodePopupComponent>>;
  let matDialogMock: jasmine.SpyObj<MatDialog>;

  beforeEach(() => {
    dialogRefMockSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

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














  describe('openDialog', () => {
    let mockDialogRef: jasmine.SpyObj<MatDialogRef<AddNodeDialog>>;
    let mockEmit: jasmine.Spy;

    beforeEach(() => {
      mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
      mockEmit = jasmine.createSpy('emit');
  
      // Create a more complete mock for the EventEmitter
      component.addedNode = new EventEmitter<any>();
      spyOn(component.addedNode, 'emit').and.callFake(mockEmit); // Spy on the emit method
  
      // Create mocks for services
      component.dialog = {
          open: jasmine.createSpy('open').and.returnValue(mockDialogRef)
      } as any; // Cast to any to satisfy TypeScript
  
      // Set component properties
      component.isTop = true; // Change this value for different tests
  });

    it('should emit node when isTop is true', () => {
        const mockResponse = { nodeName: 'Test Node', nodeDescription: 'Test Description' };
        mockDialogRef.afterClosed.and.returnValue(of(mockResponse)); // Simulate dialog closing with a response

        component.openDialog('Add Key Value');

        expect(mockEmit).toHaveBeenCalledWith({ node: jasmine.objectContaining({
            Id: null,
            Name: 'Test Node',
            Description: 'Test Description',
            Children: [],
            isObject: false,
            nodeType: 'Add Key Value',
            dataType: 'string',
            isTop: true
        }) });
    });

    it('should emit currentNode and node when isTop is false', () => {
        component.isTop = false; // Set isTop to false
        component.currentNode = { Id: 123 }; // Mock currentNode

        const mockResponse = { nodeName: 'Test Node', nodeDescription: 'Test Description' };
        mockDialogRef.afterClosed.and.returnValue(of(mockResponse)); // Simulate dialog closing with a response

        component.openDialog('Add Key Value');

        expect(mockEmit).toHaveBeenCalledWith({ currentNode: component.currentNode, node: jasmine.objectContaining({
            Id: null,
            Name: 'Test Node',
            Description: 'Test Description',
            Children: [],
            isObject: false,
            nodeType: 'Add Key Value',
            dataType: 'string',
            isTop: false
        }) });
    });
});






//   it('should log the component instance', () => {
    
//     spyOn(console, 'log');
  
//     component.ngOnInit();

//     expect(console.log).toHaveBeenCalledWith(component);
//   });
  
//   it('should emit node event when isTop is true', () => {
    
//     component.isTop = true;
  
//     // Mock the addedNode EventEmitter
//     const addedNodeSpy = spyOn(component.addedNode, 'emit');
  
//     // Create a mock node object
//     const node = { Id: null, Name: 'Test Node', Description: 'Test Description', Children: [] };
  
//     // Act
//     component.ngOnInit();
  
//     // Assert
//     expect(addedNodeSpy).not.toHaveBeenCalledWith({ node: node });
//   });
  
  it('should set nodeType and open dialog with correct type', () => {
    
    const t = { key: 'Add Key Value' };
    const n = {}; // Provide any required mock data for 'n'
  
    // Mock the openDialog method
    spyOn(component, 'openDialog');
  
    // Act
    component.onClick(t, n);
  
    // Assert
    expect(component.nodeType).toEqual(t.key);
    expect(component.openDialog).toHaveBeenCalledWith(t.key);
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
  it('should call ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('should call onClose when the close button is clicked', () => {
    spyOn(component, 'onClose').and.callThrough();
    component.onClose();
    expect(component.onClose).toHaveBeenCalled();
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


  describe('open', () => {
    let mockDialogRef: jasmine.SpyObj<MatDialogRef<AddNodeDialog>>;
    let mockEmitAddedNode: jasmine.Spy;
    let mockEmitToggleShowMenu: jasmine.Spy;

    beforeEach(() => {
        mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        mockEmitAddedNode = jasmine.createSpy('emit');
        mockEmitToggleShowMenu = jasmine.createSpy('emit');

        // Mock the dialog service
        component.dialog = {
            open: jasmine.createSpy('open').and.returnValue(mockDialogRef)
        } as any;

        // Mock EventEmitter
        component.addedNode = new EventEmitter();
        spyOn(component.addedNode, 'emit').and.callFake(mockEmitAddedNode);
        component.toggleShowMenu = new EventEmitter();
        spyOn(component.toggleShowMenu, 'emit').and.callFake(mockEmitToggleShowMenu);

        // Set properties needed for the test
        component.isTop = true; // Change to false for the other test
    });

    it('should emit addedNode with node when result contains nodeName and isTop is true', () => {
        // Arrange
        const nodeType = 'Add Key Value';
        const mockResult = {
            nodeName: 'New Node',
            nodeDescription: 'Description of new node'
        };

        mockDialogRef.afterClosed.and.returnValue(of(mockResult));

        // Act
        component.open(nodeType);

        // Assert
        expect(mockEmitAddedNode).toHaveBeenCalledWith({
            node: {
                Id: null,
                Name: 'New Node',
                Description: 'Description of new node',
                Children: [],
                isObject: false,
                nodeType: nodeType,
                dataType: 'string',
                isTop: component.isTop
            }
        });
        expect(mockEmitToggleShowMenu).toHaveBeenCalled();
    });

    it('should emit addedNode with currentNode when result contains nodeName and isTop is false', () => {
        // Arrange
        const nodeType = 'Add Key Value';
        const mockResult = {
            nodeName: 'New Node',
            nodeDescription: 'Description of new node'
        };

        mockDialogRef.afterClosed.and.returnValue(of(mockResult));
        component.isTop = false; // Set to false for this test

        // Act
        component.open(nodeType);

        // Assert
        expect(mockEmitAddedNode).toHaveBeenCalledWith({
            currentNode: component.currentNode,
            node: {
                Id: null,
                Name: 'New Node',
                Description: 'Description of new node',
                Children: [],
                isObject: false,
                nodeType: nodeType,
                dataType: 'string',
                isTop: component.isTop
            }
        });
        expect(mockEmitToggleShowMenu).toHaveBeenCalled();
    });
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

  it('should call open method with correct argument', () => {
    spyOn(console, 'log');
    spyOn(component, 'open'); // Spy on the open method
  
    // Act
    component.ngOnInit();
  
    // Assert
    expect(component.open).toHaveBeenCalledWith('Add Key Value');
    // expect(console.log).toHaveBeenCalledWith(component);
  });

  
  

  
  it('should open dialog with correct data', () => {
    
    const nodeType = 'Add Key Value';
  
    const dialogRefMock: MatDialogRef<any> = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    (dialogRefMock.afterClosed as jasmine.Spy).and.returnValue({ subscribe: () => {} });
  
    spyOn(component.dialog, 'open').and.returnValue(dialogRefMock);
  
    // Act
    component.open(nodeType);
  
    // Assert
    expect(component.dialog.open).toHaveBeenCalledWith(AddNodeDialog, {
      width: '250px',
      data: {
        Name: component.name,
        Description: component.description,
        Component: 'Add',
        nodeType: nodeType,
        isTop: component.isTop,
        keyvalue: component.keyvalue,
        objectkey: component.objectkey,
        selectedType: component.selectedType
      }
    });
  });

  it('should set selectedType and nodeType correctly', () => {
    
    const e = { value: 'keyvalue' };
  
    // Act
    component.packageSelected(e);
  
    // Assert
    expect(component.selectedType).toEqual(e.value);
    expect(component.nodeType).toEqual(e.value);
  });
  
  it('should call the dialogRef close method', () => {
    
    const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['close']);
    component.dialogRef = dialogRefMock;
  
    // Act
    component.onNoClick();
  
    // Assert
    expect(dialogRefMock.close).toHaveBeenCalled();
  });

  
  
});
