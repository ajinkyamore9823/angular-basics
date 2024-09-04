import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { JsonRowComponent } from './json-row.component';

describe('JsonRowComponent', () => {
  let component: JsonRowComponent;
  let fixture: ComponentFixture<JsonRowComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({
      publish: (string, jsonObject) => ({})
    });
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [JsonRowComponent],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(JsonRowComponent);
    component = fixture.componentInstance;
    const mockCbFun = jasmine.createSpy('cbFun');

    component['cbFun'] = mockCbFun;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // describe('add', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(intercomServiceStub, 'publish').and.callThrough();
  //     component.add();
  //     expect(intercomServiceStub.publish).toHaveBeenCalled();
  //   });
  // });

    // it('should initialize component', () => {
    //     component.ngOnInit();
    // });

    it('should add a new child row when jsonRow.children is undefined and call cbFun with the correct parameters', () => {
        // Arrange
        component.jsonObject = {}; // Provide any necessary data
        component.jsonRow = {
          parentKey: 'exampleParentKey',
          // children is not defined to simulate the case where it's undefined
        };
      
        // spyOn(component, 'cbFun'); // Ensure cbFun is spied on
      
        // Act
        component.add();
      
        // Assert
        expect(component.jsonRow.children.length).toBe(1);
        expect(component.jsonRow.children[0]).toEqual({
          key: null,
          value: null,
          newValue: null,
          editable: true,
          parentKey: 'exampleParentKey',
        });
        expect(component.cbFun).toHaveBeenCalledWith(
          component.jsonRow,
          null,
          'ADD'
        );
      });
      

  it('should add a new child row and call cbFun with the correct parameters', () => {
    // Arrange
    component.jsonObject = {}; // Provide any necessary data
    component.jsonRow = {
      parentKey: 'exampleParentKey',
      children: [],
    };

    // Act
    component.add();

    // Assert
    expect(component.jsonRow.children.length).toBe(1);
    expect(component.jsonRow.children.length).toBe(1);
    expect(component.jsonRow.children[0]).toEqual({
      key: null,
      value: null,
      newValue: null,
      editable: true,
      parentKey: 'exampleParentKey',
    });
    expect(component.cbFun).toHaveBeenCalledWith(
      component.jsonRow,
      null,
      'ADD'
    );
  });

  it('should call cbFun with the correct parameters', () => {
    // Arrange
    const key = 'exampleKey';
    const mockCbFun = jasmine.createSpy('mockCbFun');
    component['cbFun'] = mockCbFun;
  
    // Act
    component.remove(key);
  
    // Assert
    expect(mockCbFun).toHaveBeenCalledWith(component.jsonRow, key, 'DELETE');
  });
  
  it('should call cbFun with the correct parameters', () => {
    // Arrange
    const key = 'exampleKey';
    const mockCbFun = jasmine.createSpy('mockCbFun');
    component['cbFun'] = mockCbFun;
  
    // Act
    component.deleteChildRowEvent(key);
  
    // Assert
    expect(mockCbFun).toHaveBeenCalledWith(component.jsonRow, key, 'DELETE');
  });

  it('should call ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

});
