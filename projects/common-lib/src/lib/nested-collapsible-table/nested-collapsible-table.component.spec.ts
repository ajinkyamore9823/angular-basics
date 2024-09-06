import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { SimpleChanges } from '@angular/core';
import { DeviceControllerService } from 'api-lib';
import { NestedCollapsibleTableComponent } from './nested-collapsible-table.component';
import { of } from 'rxjs';

describe('NestedCollapsibleTableComponent', () => {
  let component: NestedCollapsibleTableComponent;
  let fixture: ComponentFixture<NestedCollapsibleTableComponent>;
  let deviceControllerServiceStub: Partial<DeviceControllerService>;

  beforeEach(() => {
    deviceControllerServiceStub = {
      downloadFileUsingGET: jasmine.createSpy('downloadFileUsingGET').and.returnValue(of({}))
    };

    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NestedCollapsibleTableComponent],
      providers: [
        { provide: Renderer2, useValue: {} },
        { provide: DeviceControllerService, useValue: deviceControllerServiceStub }
      ]
    });
    fixture = TestBed.createComponent(NestedCollapsibleTableComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('forSoftware has default value', () => {
    expect(component.forSoftware).toEqual(true);
  });

  it('openedElement has default value', () => {
    expect(component.openedElement).toEqual(false);
  });

  it('isTableCollapsable has default value', () => {
    expect(component.isTableCollapsable).toEqual(true);
  });

  it('fontStyleBold has default value', () => {
    expect(component.fontStyleBold).toEqual('font-weight: normal');
  });

  it('innerDisplayedColumns has default value', () => {
    expect(component.innerDisplayedColumns).toEqual([
      'Component File Name',
      'Version No.',
      'Activation Time'
    ]);
  });

  describe('ngOnChanges', () => {
    it('processes data when forSoftware is true', () => {
      const simpleChanges: SimpleChanges = {
        dataSource: {
          currentValue: [{ someData: 'test' }],
          previousValue: undefined,
          firstChange: true,
          isFirstChange: () => true
        }
      };
      spyOn(component, 'processSW').and.callThrough();
      component.forSoftware = true;
      component.ngOnChanges(simpleChanges);
      expect(component.processSW).toHaveBeenCalled();
    });

    it('does not process data when forSoftware is false and dataSource is undefined', () => {
      const simpleChanges: SimpleChanges = {
        dataSource: {
          currentValue: undefined,
          previousValue: undefined,
          firstChange: true,
          isFirstChange: () => true
        }
      };
      spyOn(component, 'process').and.callThrough();
      component.forSoftware = false;
      component.ngOnChanges(simpleChanges);
      expect(component.process).not.toHaveBeenCalled();
    });

    it('processes data when forSoftware is false and dataSource is defined', () => {
      const simpleChanges: SimpleChanges = {
        dataSource: {
          currentValue: [{ someData: 'test' }],
          previousValue: undefined,
          firstChange: true,
          isFirstChange: () => true
        }
      };
      spyOn(component, 'process').and.callThrough();
      component.forSoftware = false;
      component.dataSource = [{ someData: 'test' }];
      component.ngOnChanges(simpleChanges);
      expect(component.process).toHaveBeenCalled();
    });
  });

  describe('ngOnInit', () => {
    it('initializes component correctly', () => {
      spyOn(component, 'processSW').and.callThrough();
      spyOn(component, 'process').and.callThrough();
      component.ngOnInit();
      expect(component.expandedElement).toBe(-1);

      // Check if either processSW or process is called based on forSoftware flag
      if (component.forSoftware) {
        expect(component.processSW).toHaveBeenCalled();
      } else if (component.dataSource) {
        expect(component.process).toHaveBeenCalled();
      }
    });

    it('sets fontStyleBold when openedElement is a number', () => {
      component.openedElement = 0;
      component.ngOnInit();
      expect(component.fontStyleBold).toBe('font-weight: bold');
    });
  });

  describe('toggleRow', () => {
    it('emits rowClicked event and toggles expandedElement', () => {
      spyOn(component.rowClicked, 'emit');
      const element = { someData: 'test' };
      const index = 1;
      component.toggleRow(element, index);
      expect(component.rowClicked.emit).toHaveBeenCalledWith({ element, index });
      expect(component.expandedElement).toBe(1);
      component.toggleRow(element, index);
      expect(component.expandedElement).toBe(-1);
    });
  });

  describe('processSW', () => {
    it('processes software data correctly', () => {
      const testData = [{
        ModuleDownloadDescriptor: {
          'device-type': 'testDevice',
          UpdateVersion: '1.0',
          'File-name': 'test.file'
        }
      }];
      const result = component.processSW(testData);
      expect(result.length).toBe(1);
      expect(result[0].DDVERSION).toBe('VehicleDownloadDescriptor');
      expect(result[0]['DEVICE TYPE']).toBe('testDevice');
    });
  });

  describe('process', () => {
    it('processes general data correctly', () => {
      const testData = [{
        name: 'Test',
        children: [{ subItem: 'SubTest' }]
      }];
      component.process(testData);
      expect(component.displayedColumns).toContain('name');
      expect(component.innerDisplayedColumns).toContain('subItem');
    });
  });

  describe('snakeToHypen', () => {
    it('converts snake case to hyphen case', () => {
      expect(component.snakeToHypen('test_case')).toBe('test_Case');
      expect(component.snakeToHypen('TEST_CASE')).toBe('test_Case');
    });
  });

  describe('callParent', () => {
    it('emits download event', () => {
      spyOn(component.download, 'next');
      const testData = 'testData';
      component.callParent(testData);
      expect(component.download.next).toHaveBeenCalledWith(testData);
    });
  });
  describe('processSW', () => {
    it('handles multiple submanifests correctly', () => {
      const testData = [{
        ModuleDownloadDescriptor: [
          {
            UpdateVersion: '1.0',
            'File-name': 'test1.file'
          },
          {
            UpdateVersion: '2.0',
            'File-name': 'test2.file'
          }
        ]
      }];
      const result = component.processSW(testData);
      expect(result.length).toBe(1);
      expect(result[0].submanifest.length).toBe(2);
      expect(result[0].submanifest[0]['VERSION NUMBER']).toBe('1.0');
      expect(result[0].submanifest[0]['COMPONENT FILE NAME']).toBe('test1.file');
      expect(result[0].submanifest[1]['VERSION NUMBER']).toBe('2.0');
      expect(result[0].submanifest[1]['COMPONENT FILE NAME']).toBe('test2.file');
    });

    it('handles single submanifest correctly', () => {
      const testData = [{
        ModuleDownloadDescriptor: {
          UpdateVersion: '1.0',
          'File-name': 'test.file'
        }
      }];
      const result = component.processSW(testData);
      expect(result.length).toBe(1);
      expect(result[0].submanifest.length).toBe(1);
      expect(result[0].submanifest[0]['VERSION NUMBER']).toBe('1.0');
      expect(result[0].submanifest[0]['COMPONENT FILE NAME']).toBe('test.file');
    });
  });

  describe('process', () => {
    it('handles data with children property', () => {
      const testData = [
        {
          name: 'Test',
          children: [
            { subItem: 'SubTest1' },
            { subItem: 'SubTest2' }
          ]
        }
      ];
      component.process(testData);
      expect(component.displayedColumns).toContain('name');
      expect(component.innerDisplayedColumns).toContain('subItem');
    });

    it('handles data without children property', () => {
      const testData = [
        { name: 'Test1' },
        { name: 'Test2' }
      ];
      component.process(testData);
      expect(component.displayedColumns).toEqual(['name']);
      expect(component.innerDisplayedColumns).toEqual([ 'Component File Name', 'Version No.', 'Activation Time' ]);
    });
  });

  describe('snakeToHypen', () => {
    it('converts snake case to hyphen case', () => {
      expect(component.snakeToHypen('test_case')).toBe('test_Case');
      expect(component.snakeToHypen('TEST_CASE')).toBe('test_Case');
    });
  });

  describe('callParent', () => {
    it('emits download event', () => {
      spyOn(component.download, 'next');
      const testData = 'testData';
      component.callParent(testData);
      expect(component.download.next).toHaveBeenCalledWith(testData);
    });
  });
});