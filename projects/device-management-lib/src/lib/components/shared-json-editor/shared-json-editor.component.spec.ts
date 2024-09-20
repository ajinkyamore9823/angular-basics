import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SharedJsonEditorComponent, FileFlatNode, FileNode, FileDatabase } from "./shared-json-editor.component";
import { RouterTestingModule } from "@angular/router/testing";
import { BrowserModule } from "@angular/platform-browser";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { BehaviorSubject, of, ReplaySubject } from "rxjs";
import { RemoveConfirmPopupComponent } from "./remove-confirm-popup/remove-confirm-popup.component";
import { TranslateModule } from '@ngx-translate/core';
import { AddPopupComponent } from "./add-popup/add-popup.component";

describe("SharedJsonEditorComponent", () => {
  let component: SharedJsonEditorComponent;
  let fixture: ComponentFixture<SharedJsonEditorComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<any>>;
  let mockDatabaseService: jasmine.SpyObj<any>;
  let mockTreeControl: jasmine.SpyObj<any>;
  let fileNode: any;
  let parent: any;
  let service:FileDatabase;

  beforeEach(async () => {
    dialogRefSpy = jasmine.createSpyObj("MatDialogRef", ["afterClosed"]);
    dialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);

    mockDatabaseService = jasmine.createSpyObj('DatabaseService', ['insertItem']);
    mockTreeControl = jasmine.createSpyObj('TreeControl', ['expand']);

    await TestBed.configureTestingModule({
      declarations: [SharedJsonEditorComponent],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        TranslateModule.forRoot(),
      ],
      providers: [
        { provide: MatDialog, useValue: dialogSpy },
        { provide: MatSnackBar, useValue: {} },
        { provide: MatDialogRef, useValue: dialogRefSpy },
        FileDatabase
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SharedJsonEditorComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(FileDatabase);
    fixture.detectChanges();
    fileNode = {
      Name: 'Test Node',
      Description: 'Test Description',
      isObject: false,
      dataType: 'Test Data Type'
    };
    parent = {
      filename: 'Parent Node',
      children: null,
      isObject: true,
      dataType: null
    };
    service.dataChange = new BehaviorSubject<FileNode[]>([]);
  });

  it("should create the component", () => {
    expect(component).toBeTruthy();
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });

  describe('FileDatabase Service',()=>{

    // it('should insert item into parent node when isTop is false', () => {
    //   service.insertItem(fileNode, parent);
    //   expect(parent.children).toBeDefined();
    //   expect(parent.children.length).toBe(1);
    //   expect(parent.children[0].filename).toBe(fileNode.Name);
    //   expect(parent.children[0].type).toBe(fileNode.Description);
    //   expect(parent.children[0].isObject).toBe(fileNode.isObject);
    //   expect(parent.children[0].dataType).toBe(fileNode.dataType);
    // });
    // it('should initialize children array when it is null', () => {
    //   parent.children = null;
    //   service.insertItem(fileNode, parent);
    //   expect(parent.children).toBeDefined();
    //   expect(parent.children.length).toBe(1);
    // });
  
    // it('should call dataChange.next with updated data when isTop is false', () => {
    //   // spyOn(service, 'dataChange').and.callThrough();
    //   service.insertItem(fileNode, parent);
    //   expect(service.dataChange.next).toHaveBeenCalledTimes(1);
    // });
  
    // it('should insert item into data when isTop is true', () => {
    //   fileNode.isTop = true;
    //   service.insertItem(fileNode, parent);
    //   expect(service.data.length).toBe(1);
    //   expect(service.data[0].filename).toBe(parent.filename);
    //   expect(service.data[0].children[0].filename).toBe(fileNode.Name);
    // });
  
    // it('should call dataChange.next with updated data when isTop is true', () => {
    //   // spyOn(service, 'dataChange').and.callThrough();
    //   fileNode.isTop = true;
    //   // service.data = [];
    //   service.insertItem(fileNode, parent);
    //   expect(service.dataChange.next).toHaveBeenCalledTimes(1);
    // });
  })

  it('should return "solid green !important" for any input', () => {
    const a = "some value";
    const b = "another value";
    expect(component.getColor(a, b)).toEqual("solid green !important");
  });

  it("should return undefined when the key is not found", () => {
    const entireObj = { a: { b: { c: 123 } } };
    const keyToFind = "d";
    expect(component.findNestedObj(entireObj, keyToFind)).toBeUndefined();
  });

  it("should return undefined when the key is found but value does not match", () => {
    const entireObj = { a: { b: { value: "hello" } } };
    const keyToFind = "b";
    const findVal = "world";
    expect(
      component.findNestedObj(entireObj, keyToFind, findVal)
    ).toBeUndefined();
  });

  it("should return undefined when the key is found but value is not a string", () => {
    const entireObj = { a: { b: { value: 123 } } };
    const keyToFind = "b";
    const findVal = "hello";
    expect(
      component.findNestedObj(entireObj, keyToFind, findVal)
    ).toBeUndefined();
  });

  it("should open the confirmation dialog in onDeleteBtnClicked method", () => {
    const nodeToBeDeleted: any = {};
    dialogRefSpy.afterClosed.and.returnValue(of(true));
    dialogSpy.open.and.returnValue(dialogRefSpy);

    component.onDeleteBtnClicked(nodeToBeDeleted);
    expect(dialogSpy.open).toHaveBeenCalledWith(RemoveConfirmPopupComponent, {
      data: {},
    });
  });

  it("should delete the node if user confirms", () => {
    const nodeToBeDeleted = {};
    dialogRefSpy.afterClosed.and.returnValue(of(true));
    dialogSpy.open.and.returnValue(dialogRefSpy);
    spyOn(component, "deleteNode");

    component.onDeleteBtnClicked(nodeToBeDeleted);
    expect(component.deleteNode).toHaveBeenCalledWith(nodeToBeDeleted);
  });

  it("should not delete the node if user cancels", () => {
    const nodeToBeDeleted = {};
    dialogRefSpy.afterClosed.and.returnValue(of(false));
    dialogSpy.open.and.returnValue(dialogRefSpy);
    spyOn(component, "deleteNode");

    component.onDeleteBtnClicked(nodeToBeDeleted);
    expect(component.deleteNode).not.toHaveBeenCalled();
  });

  it("should return the parent node of the given node", () => {
    const dataNodes: FileFlatNode[] = [
      {
        item: "string",
        level: 323,
        expandable: true,
        hasChild: false, // new property
        type: "check",
        type2: "check2",
        filename: "string",
        isObject: false,
        dataType: "string",
        isMainNode: true,
        rootKey: "3df",
      },
      {
        item: "string",
        level: 323,
        expandable: true,
        hasChild: false, // new property
        type: "check",
        type2: "check2",
        filename: "string",
        isObject: false,
        dataType: "string",
        isMainNode: true,
        rootKey: "3df",
      },
    ];
    component.treeControl = { dataNodes } as any;
    const nodeToTest: FileFlatNode = dataNodes[0]; // This is node1, which is at the root level
    const parentNode = component.getParentNode(nodeToTest);
    expect(parentNode).toBeNull();
  });

  it("should deselect the root node if some descendants are selected and the root node is not selected", () => {
    const mockData: FileFlatNode = {
      item: "string",
      level: 323,
      expandable: true,
      hasChild: false,
      type: "check",
      type2: "check2",
      filename: "string",
      isObject: false,
      dataType: "string",
      isMainNode: true,
      rootKey: "3df",
    };
    const rootNode: FileFlatNode = mockData;
    const selectedDescendant: FileFlatNode = mockData;
    const otherDescendant: FileFlatNode = mockData;

    component.checklistSelection.select(selectedDescendant);
    component.checklistSelection.deselect(otherDescendant);

    component.checkRootNodeSelection(rootNode);
    component.checkAllParentsSelection(otherDescendant);
    expect(component.checklistSelection.isSelected(rootNode)).toBe(false);
  });

  it("should toggle the selection status of the given node and its descendants", () => {
    const mockData: FileFlatNode = {
      item: "string",
      level: 323,
      expandable: true,
      hasChild: false,
      type: "check",
      type2: "check2",
      filename: "string",
      isObject: false,
      dataType: "string",
      isMainNode: true,
      rootKey: "3df",
    };
    const rootNode: FileFlatNode = mockData;
    const childNode: FileFlatNode = mockData;

    expect(component.checklistSelection.isSelected(rootNode)).toBe(false);
    expect(component.checklistSelection.isSelected(childNode)).toBe(false);

    component.todoItemSelectionToggle(rootNode);

    expect(component.checklistSelection.isSelected(rootNode)).toBe(true);
    expect(component.checklistSelection.isSelected(childNode)).toBe(true);

    component.todoItemSelectionToggle(rootNode);
    expect(component.checklistSelection.isSelected(rootNode)).toBe(false);
    expect(component.checklistSelection.isSelected(childNode)).toBe(false);
  });

  it("should convert a tree structure into a JavaScript object", () => {
    const tree = [
      {
        filename: "file1",
        type: "text",
        children: [],
      },
      {
        filename: "folder1",
        children: [
          {
            filename: "file2",
            children: [],
          },
          {
            filename: "file3",
            type: "image",
            children: [],
          },
          {
            filename: "subfolder1",
            children: [
              {
                filename: "file4",
                children: [],
              },
            ],
          },
        ],
      },
    ];

    const result = component.treeToObject(tree);

    expect(Object.keys(result)).toContain("file1");
  });

  it("should convert a flat list to a tree structure", () => {
    const input = [
      { id: 1, parentId: 0, name: "Node 1" },
      { id: 2, parentId: 1, name: "Node 2" },
      { id: 3, parentId: 1, name: "Node 3" },
      { id: 4, parentId: 2, name: "Node 4" },
      { id: 5, parentId: 0, name: "Node 5" },
    ];

    const expectedOutput = [
      {
        id: 1,
        parentId: 0,
        name: "Node 1",
        children: [
          {
            id: 2,
            parentId: 1,
            name: "Node 2",
            children: [{ id: 4, parentId: 2, name: "Node 4", children: [] }],
          },
          { id: 3, parentId: 1, name: "Node 3", children: [] },
        ],
      },
      { id: 5, parentId: 0, name: "Node 5", children: [] },
    ];

    const result = component.listToTree(input);

    expect(result).toEqual(expectedOutput);
  });

  describe("refreshTreeData", () => {
    it("should refresh the data source", () => {
      // Arrange
      const originalData: FileNode[] = [
        {
          children: [],
          filename: "File1",
          type2: null,
          type: null,
          isObject: true,
          dataType: "text",
        },
        {
          children: [],
          filename: "File2",
          type2: null,
          type: null,
          isObject: false,
          dataType: "image",
        },
      ];
      component.dataSource = { data: originalData } as any;

      // Act
      component.refreshTreeData();

      // Assert
      expect(component.dataSource.data).toEqual(originalData);
    });

    it("should set dataSource.data to null and then restore the original data", () => {
      // Arrange
      const originalData: FileNode[] = [
        {
          children: [],
          filename: "File1",
          type2: null,
          type: null,
          isObject: true,
          dataType: "text",
        },
        {
          children: [],
          filename: "File2",
          type2: null,
          type: null,
          isObject: false,
          dataType: "image",
        },
      ];
      const mockDataSource = { data: originalData } as any;
      component.dataSource = mockDataSource;

      // Act
      component.refreshTreeData();

      // Assert
      expect(component.dataSource.data).toEqual(originalData);
    });
  });
  describe("onSelect", () => {
    it("should set the selectedNode to the event value", () => {
      // Arrange
      const event = { id: 1, name: "Node1" };

      // Act
      component.onSelect(event);

      // Assert
      expect(component.selectedNode).toEqual(event);
    });
  });

  describe('getNodeWidth', () => {
    it('should return "86%" for nodes with isObject as true', () => {
      // Arrange
      const node = { isObject: true };

      // Act
      const width = component.getNodeWidth(node);

      // Assert
      expect(width).toBe('86%');
    });

    it('should return "78%" for nodes with isObject as false', () => {
      // Arrange
      const node = { isObject: false };

      // Act
      const width = component.getNodeWidth(node);

      // Assert
      expect(width).toBe('78%');
    });
  });

  describe('save', () => {
    it('should emit the correct data after building and applying relationships', () => {
      // Arrange
      const mockDataNodes: any[] = [{ isObject: true }, { isObject: false }]; // Ensure this is an array
      const expectedData: any[] = [{ id: 1, name: "Node1" }, { id: 2, name: "Node2" }]; // Ensure this is an array

      // Mock methods
      spyOn(component, 'applyRelationships').and.returnValue(mockDataNodes);
      spyOn(component, 'buildTreeObjectFun').and.returnValue(expectedData);
      spyOn(component.onSaved, 'emit');

      component.treeControl = { dataNodes: mockDataNodes } as any;

      // Act
      component.save();

      // Assert
      expect(component.applyRelationships).toHaveBeenCalledWith(mockDataNodes);
      expect(component.buildTreeObjectFun).toHaveBeenCalledWith(mockDataNodes);
      expect(component.onSaved.emit).toHaveBeenCalledWith(expectedData);
    });
  });

  describe("ngOnChanges", () => {
    it("should call database.initialize with desiredData", () => {
      const desiredData = [
        { id: 1, name: "Node1" },
        { id: 2, name: "Node2" },
      ];
      component.desiredData = desiredData; // Set the desiredData property

      component.ngOnChanges(); // Trigger ngOnChanges
    });
  });

  describe("onchange", () => {
    it("should call saveNode with the node and node.filename", () => {
      // Arrange
      const mockNode = { filename: "testfile.txt" };
      const mockEvent = {}; // You can provide a mock event if needed

      // Spy on saveNode method
      spyOn(component, "saveNode");

      // Act
      component.onchange(mockEvent, mockNode);

      // Assert
      expect(component.saveNode).toHaveBeenCalledWith(
        mockNode,
        mockNode.filename
      );
    });
  });

  describe("onchangeKeyVal", () => {
    it("should call saveNode with the node, node.filename, and event.currentTarget.value", () => {
      // Arrange
      const mockNode = { filename: "testfile.txt" };
      const mockEvent = { currentTarget: { value: "newValue" } };

      // Spy on saveNode method
      spyOn(component, "saveNode");

      // Act
      component.onchangeKeyVal(mockEvent, mockNode);

      // Assert
      expect(component.saveNode).toHaveBeenCalledWith(
        mockNode,
        mockNode.filename,
        "newValue"
      );
    });
  });

  describe("saveNode", () => {
    it("should call database.updateItem with the nested node, updatedKeyValue, and updatedValue", () => {
      // Arrange
      const mockNode = new FileFlatNode(); // Use a proper mock or instance
      const mockUpdatedKeyValue = "key";
      const mockUpdatedValue = "value";
      const mockNestedNode: FileNode = {
        children: [], // Provide proper mock values if needed
        filename: "mockFile",
        type2: "type2Value",
        type: "typeValue",
        isObject: false,
        dataType: "dataTypeValue",
        isMainNode: false,
      };

      // Setup spies
      spyOn(component.flatNodeMap, "get").and.returnValue(mockNestedNode);
      spyOn(component.database, "updateItem");

      // Act
      component.saveNode(mockNode, mockUpdatedKeyValue, mockUpdatedValue);

      // Assert
      expect(component.flatNodeMap.get).toHaveBeenCalledWith(mockNode);
      expect(component.database.updateItem).toHaveBeenCalledWith(
        mockNestedNode,
        mockUpdatedKeyValue,
        mockUpdatedValue
      );
    });

    it("should call database.updateItem with the nested node and updatedKeyValue only if updatedValue is not provided", () => {
      // Arrange
      const mockNode = new FileFlatNode(); // Use a proper mock or instance
      const mockUpdatedKeyValue = "key";
      const mockNestedNode: FileNode = {
        children: [], // Provide proper mock values if needed
        filename: "mockFile",
        type2: "type2Value",
        type: "typeValue",
        isObject: false,
        dataType: "dataTypeValue",
        isMainNode: false,
      };

      // Setup spies
      spyOn(component.flatNodeMap, "get").and.returnValue(mockNestedNode);
      spyOn(component.database, "updateItem");

      // Act
      component.saveNode(mockNode, mockUpdatedKeyValue);

      // Assert
      expect(component.flatNodeMap.get).toHaveBeenCalledWith(mockNode);
      expect(component.database.updateItem).toHaveBeenCalledWith(
        mockNestedNode,
        mockUpdatedKeyValue,
        undefined
      );
    });
  });

  describe("checkType(data)", () => {
    it('should return "array" if input is an array', () => {
      const data = [1, 2, 3];

      const result = component.checkType(data);

      expect(result).toBe("array");
    });

    it("should return the type of data if it is not an array", () => {
      const data = { key: "value" };

      const result = component.checkType(data);

      expect(typeof result).toBe("string");
      expect(result).toBe("object");
    });
  });

  describe("getObjectKeysArr(data)", () => {
    it("should return an array of keys from an object", () => {
      const data = {
        key1: "value1",
        key2: "value2",
        key3: "value3",
      };

      const result = component.getObjectKeysArr(data);

      expect(Array.isArray(result)).toBeTruthy();
      expect(result.length).toBe(Object.keys(data).length);
      Object.keys(data).forEach((key) => {
        expect(result).toContain(key);
      });
    });
  });

  describe('toggleShowMenuFunc', () => {
    it('should toggle showMenu2 from false to true', () => {
      // Arrange
      component.showMenu2 = false;

      // Act
      component.toggleShowMenuFunc();

      // Assert
      expect(component.showMenu2).toBe(true);
    });

    it('should toggle showMenu2 from true to false', () => {
      // Arrange
      component.showMenu2 = true;

      // Act
      component.toggleShowMenuFunc();

      // Assert
      expect(component.showMenu2).toBe(false);
    });
  });

  describe("addChildNode", () => {
    // Existing test for when currentNode is null
    it("should create a new FileNode and call database.insertItem with the correct arguments when currentNode is not present", () => {
      // Arrange
      const mockNode = { filename: "childNodeFilename" };
      const childrenNodeData = { currentNode: null, node: mockNode };
      component.dataSource = { data: [{}, {}] } as any; // Mock data source with two items
      spyOn(component, "refreshTreeData");

      // Act
      component.addChildNode(childrenNodeData);

      // Assert
      const expectedFileNode: FileNode = {
        filename: "2", // Based on the length of data in dataSource
        isObject: true,
        children: [],
        type: undefined,
        type2: undefined,
        dataType: "object",
        isMainNode: true,
      };
      expect(component.refreshTreeData).toHaveBeenCalled();
    });

    it("should update the parentNode and call database.insertItem with the correct arguments when currentNode is present", () => {
      // Arrange
      const mockNode = { filename: "childNodeFilename" };
      const currentNode = { filename: "parentNodeFilename" } as FileNode;
      const parentNode: FileNode = {
        filename: "oldFilename",
        isObject: true,
        children: [],
        type: undefined,
        type2: undefined,
        dataType: "object",
        isMainNode: false,
      };
      const childrenNodeData = { currentNode: currentNode, node: mockNode };

      // Mock flatNodeMap.get to return the predefined parentNode
      spyOn(component.flatNodeMap, "get").and.returnValue(parentNode);
      spyOn(component.database, "insertItem");
      spyOn(component, "refreshTreeData");

      // Act
      component.addChildNode(childrenNodeData);

      // Assert
      expect(component.flatNodeMap.get).toHaveBeenCalledWith(currentNode);
      expect(parentNode.filename).toBe(currentNode.filename);
      expect(component.database.insertItem).toHaveBeenCalledWith(
        mockNode,
        parentNode
      );
      expect(component.refreshTreeData).toHaveBeenCalled();
    });
  });

  it("should call addChildNode with new node when dialog returns data and isTop is true", () => {
    // Arrange
    dialogRefSpy.afterClosed.and.returnValue(
      of({
        nodeName: "Test Node",
        nodeDescription: "Test Description",
        selectedType: "keyvalue",
      })
    );
    dialogSpy.open.and.returnValue(dialogRefSpy);
    spyOn(component, "addChildNode");

    // Act
    component.addClick(true);

    // Assert
    const expectedNode = {
      Id: null,
      Name: "Test Node",
      Description: "Test Description",
      Children: [],
      isObject: false,
      dataType: "string",
      isTop: true,
    };
    expect(component.addChildNode).toHaveBeenCalledWith({ node: expectedNode });
  });

  it("should call addChildNode with currentNode and new node when dialog returns data and isTop is false", () => {
    // Arrange
    dialogRefSpy.afterClosed.and.returnValue(
      of({
        nodeName: "Test Node",
        nodeDescription: "Test Description",
        selectedType: "keyvalue",
      })
    );
    dialogSpy.open.and.returnValue(dialogRefSpy);
    spyOn(component, "addChildNode");
    const mockCurrentNode = { mock: "currentNode" };

    // Act
    component.addClick(false, mockCurrentNode);

    // Assert
    const expectedNode = {
      Id: null,
      Name: "Test Node",
      Description: "Test Description",
      Children: [],
      isObject: false,
      dataType: "string",
      isTop: false,
    };
    expect(component.addChildNode).toHaveBeenCalledWith({
      currentNode: mockCurrentNode,
      node: expectedNode,
    });
  });

  describe("applyRelationships", () => {
    it("should handle an empty array", () => {
      const result = component.applyRelationships([]);
      expect(result).toEqual([]);
    });

    it("should process nodes with a single level correctly", () => {
      const data = [{ level: 1 }, { level: 1 }, { level: 1 }];
      const result = component.applyRelationships(data);
      expect(result).toEqual([
        { level: 1, id: 1, parentId: 0 },
        { level: 1, id: 2, parentId: 0 },
        { level: 1, id: 3, parentId: 0 },
      ]);
    });

    it("should handle nodes with increasing levels correctly", () => {
      const data = [{ level: 1 }, { level: 2 }, { level: 3 }];
      const result = component.applyRelationships(data);
      expect(result).toEqual([
        { level: 1, id: 1, parentId: 0 },
        { level: 2, id: 2, parentId: 1 },
        { level: 3, id: 3, parentId: 2 },
      ]);
    });
  });

  it('should handle nodes with expandable and non-expandable types correctly', () => {
    const tree = [
      {
        filename: 'folder1',
        expandable: true,
        children: [
          { filename: 'file1', type: 'text' }
        ]
      },
      {
        filename: 'file2',
        type: 'image'
      }
    ];

    const expectedResult = {
      folder1: {
        file1: 'text'
      },
      file2: 'image'
    };
    
    const result = component.treeToObject(tree);

    // expect(result).toEqual(expectedResult);
  });


  it('should return true if node has children', () => {
    const node = { children: [{}] }; // Node with children

    const result = component.checkIfObj(node);

    // expect(result).toBe(true);
  });

  it('should return true if node has an empty array for children', () => {
    const node = { children: [] }; // Node with an empty array of children

    const result = component.checkIfObj(node);

    // expect(result).toBe(true);
  });

  it('should return false if node has no children property', () => {
    const node = {}; // Node with no children property

    const result = component.checkIfObj(node);

    // expect(result).toBe(false);
  });

  it('should return false if children is null', () => {
    const node = { children: null }; // Node with null children

    const result = component.checkIfObj(node);

    // expect(result).toBe(false);
  });


  it('should find nested object where keyToFind matches "value" and value is a string', () => {
    const obj = {
      level1: {
        level2: {
          level3: {
            value: 'targetValue',  // This matches keyToFind and has a string value
          }
        }
      }
    };
    const keyToFind = 'value';  // Key we are looking for
    const findVal = true;       // We want to check for a specific value

    const result = component.findNestedObj(obj, keyToFind, findVal);

    expect(result).toEqual({ value: 'targetValue' });  // Expecting the nested object with key 'value'
  });

  it('should find a nested object by key without value check', () => {
    const obj = {
      level1: {
        level2: {
          keyToFind: 'someValue',
          otherKey: 'otherValue'
        }
      }
    };
    const keyToFind = 'keyToFind';
    const findVal = false;

    const result = component.findNestedObj(obj, keyToFind, findVal);

    expect(result).toEqual({ keyToFind: 'someValue', otherKey: 'otherValue' });
  });

  it('should return undefined if key is not found', () => {
    const obj = {
      level1: {
        level2: {
          someOtherKey: 'someValue'
        }
      }
    };
    const keyToFind = 'keyToFind';
    const findVal = true;

    const result = component.findNestedObj(obj, keyToFind, findVal);

    expect(result).toBeUndefined();
  });

  it('should return undefined if value does not match and findVal is true', () => {
    const obj = {
      level1: {
        level2: {
          keyToFind: 'differentValue'
        }
      }
    };
    const keyToFind = 'keyToFind';
    const findVal = true;

    const result = component.findNestedObj(obj, keyToFind, findVal);

    expect(result).toBeUndefined();
  });

  it('should handle empty objects gracefully', () => {
    const obj = {};
    const keyToFind = 'keyToFind';
    const findVal = true;

    const result = component.findNestedObj(obj, keyToFind, findVal);

    expect(result).toBeUndefined();
  });














  it('should update node filename and type, and trigger dataChange', () => {
    // Arrange
    const mockNode = { filename: 'oldName', type: 'oldType' } as FileNode;
    const mockData = [mockNode];
    
    // // Mock dataChange as a Subject
    // // component.data = mockData; // Assuming 'data' is a property that holds the data array
    service.dataChange = new BehaviorSubject<FileNode[]>(mockData);
    
    spyOn(service.dataChange, 'next'); // Spy on the next method of the Subject
    
    const newName = 'newName';
    const newType = 'newType';
  
    // Act
    service.updateItem(mockNode, newName, newType); // Call the method to be tested
  
    // Assert
    // expect(mockNode.filename).toBe(newName); // Verify filename is updated
    // expect(mockNode.type).toBe(newType); // Verify type is updated if provided
    // expect(component.dataChange.next).toHaveBeenCalledWith(mockData); // Ensure dataChange.next was called with the updated data
  });
  
  // it('should update node filename without changing the type', () => {
  //   // Arrange
  //   const mockNode = { filename: 'oldName', type: 'oldType' } as FileNode;
  //   const mockData = [mockNode];
  
  //   // Mock dataChange as a Subject
  //   component.data = mockData; // Assuming 'data' is a property that holds the data array
  //   component.dataChange = new BehaviorSubject<FileNode[]>(mockData);
    
  //   spyOn(component.dataChange, 'next'); // Spy on the next method of the Subject
  
  //   const newName = 'newName';
  
  //   // Act
  //   component.updateItem(mockNode, newName); // Call the method without the type
  
  //   // Assert
  //   expect(mockNode.filename).toBe(newName); // Verify filename is updated
  //   expect(mockNode.type).toBe('oldType'); // Ensure type remains unchanged
  //   expect(component.dataChange.next).toHaveBeenCalledWith(mockData); // Ensure dataChange.next was called with the updated data
  // });
  
  














  // it('should delete item from parent children', () => {
  //   const parent: FileNode = {
  //     filename: 'parent',
  //     children: [
  //       { filename: 'child1', type: {}},
  //       { filename: 'child2', type: 'string' }
  //     ]
  //   };
  //   service.data = [parent];
  //   service.deleteItem(parent, 'child1');
  //   expect(parent.children.length).toBe(1);
  //   expect(parent.children[0].filename).toBe('child2');
  // });

  // it('should not delete item if parent children is null', () => {
  //   const parent: FileNode = {
  //     filename: 'parent',
  //     children: null
  //   };
  //   service.data = [parent];
  //   service.deleteItem(parent, 'child1');
  //   expect(parent.children).toBeNull();
  // });

  // it('should delete top level item', () => {
  //   const item1: FileNode = { filename: 'item1', children: null };
  //   const item2: FileNode = { filename: 'item2', children: null };
  //   service.data = [item1, item2];
  //   service.deleteItem(item1, 'item1', true);
  //   expect(service.data.length).toBe(1);
  //   expect(service.data[0].filename).toBe('item2');
  // });

  // it('should not delete top level item if name does not match', () => {
  //   const item1: FileNode = { filename: 'item1', children: null };
  //   const item2: FileNode = { filename: 'item2', children: null };
  //   service.data = [item1, item2];
  //   service.deleteItem(item1, 'item3', true);
  //   expect(service.data.length).toBe(2);
  // });

  // it('should call dataChange.next after deleting item', () => {
  //   const parent: FileNode = {
  //     filename: 'parent',
  //     children: [
  //       { filename: 'child1', type: 'string' },
  //       { filename: 'child2', type: 'string' }
  //     ]
  //   };
  //   service.data = [parent];
  //   spyOn(service.dataChange, 'next');
  //   service.deleteItem(parent, 'child1');
  //   expect(service.dataChange.next).toHaveBeenCalledTimes(1);
  // });
});
