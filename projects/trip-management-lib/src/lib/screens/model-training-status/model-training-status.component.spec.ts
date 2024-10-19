import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { ModelTrainingStatusComponent } from './model-training-status.component';
import { BatteryRangeControllerService } from 'api-lib';
import { HttpClientModule, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { PaginationComponent } from 'common-lib';
import { ColumnMode } from '@swimlane/ngx-datatable';

describe('ModelTrainingStatusComponent', () => {
  let component: ModelTrainingStatusComponent;
  let fixture: ComponentFixture<ModelTrainingStatusComponent>;
  let batteryRangeControllerService: jasmine.SpyObj<BatteryRangeControllerService>;
  let sortAscObjSpy: jasmine.Spy;
  let sortDescObjSpy: jasmine.Spy;
  beforeEach(async () => {
    const batteryRangeControllerServiceSpy = jasmine.createSpyObj('BatteryRangeControllerService', ['getJobsByAlgorithmIdAndDatSetIdUsingGET']);
    
    await TestBed.configureTestingModule({
      declarations: [ModelTrainingStatusComponent],
      providers: [
        { provide: BatteryRangeControllerService, useValue: batteryRangeControllerServiceSpy },
        PaginationComponent
      ],
      imports: [
        HttpClientModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        })
      ]
    })
    .compileComponents();

    batteryRangeControllerService = TestBed.inject(BatteryRangeControllerService) as jasmine.SpyObj<BatteryRangeControllerService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModelTrainingStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should call getData', () => {
      spyOn(component, 'getData');
      component.ngOnInit();
      expect(component.getData).toHaveBeenCalled();
    });
  });


  describe('onDatasetChange', () => {
    it('should update dataSetId and selectedBatteryTitle and call getData', () => {
      spyOn(component, 'getData');
      spyOn(localStorage, 'setItem');
      spyOn(component.datasetChange, 'emit');

      const event = { dataSetId: 'new-id', title: 'New Title' };
      component.onDatasetChange(event);

      expect(component.dataSetId).toBe('new-id');
      expect(component.selectedBatteryTitle).toBe('New Title');
      expect(localStorage.setItem).toHaveBeenCalledWith('selectedDataset_training-eps', 'new-id');
      expect(component.getData).toHaveBeenCalled();
      expect(component.datasetChange.emit).toHaveBeenCalledWith({ datasetId: 'new-id', selectedBatteryTitle: 'New Title' });
    });
  });

  describe('afterPageSelected', () => {
    it('should update CURR_PAGE', () => {
      component.afterPageSelected(3);
      expect(component.CURR_PAGE).toBe(3);
    });
  });

  // describe('sort', () => {
  //   it('should sort rows in ascending order', () => {
  //     const sortEvent = { sorts: [{ dir: 'asc', prop: 'job' }] };
  //     component.rows = [{ job: 'B' }, { job: 'A' }];
  //     spyOn(component, 'sortAscObj').and.callThrough();
  //     component.sort(sortEvent);
  //     expect(component.sortAscObj).toHaveBeenCalledWith([{ job: 'B' }, { job: 'A' }], 'job');
  //     expect(component.rows).toEqual([{ job: 'A' }, { job: 'B' }]);
  //   });

  //   it('should sort rows in descending order', () => {
  //     const sortEvent = { sorts: [{ dir: 'desc', prop: 'job' }] };
  //     component.rows = [{ job: 'A' }, { job: 'B' }];
  //     spyOn(component, 'sortDescObj').and.callThrough();
  //     component.sort(sortEvent);
  //     expect(component.sortDescObj).toHaveBeenCalledWith([{ job: 'A' }, { job: 'B' }], 'job');
  //     expect(component.rows).toEqual([{ job: 'B' }, { job: 'A' }]);
  //   });
  // });

 


  describe('getData', () => {
    it('should handle case where dataSetId is null or undefined', () => {
      component.dataSetId = null;
      component.getData();
      expect(component.totalRowCount).toBe(0);
      expect(component.rows).toEqual([]);
      expect(component.paginatedRows).toEqual([]);
    });

    // it('should call getJobsByAlgorithmIdAndDatSetIdUsingGET and set rows and paginatedRows', fakeAsync(() => {
    //   const mockResponse = new HttpResponse({
    //     body: {
    //       content: [
    //         { job: 'Job 1' },
    //         { job: 'Job 2' }
    //       ]
    //     }
    //   });

    //   batteryRangeControllerService.getJobsByAlgorithmIdAndDatSetIdUsingGET.and.returnValue(of(mockResponse));
    //   component.dataSetId = 'test-id';
    //   component.selectedAlgorithm = 'test-algorithm';
    //   component.getData();

    //   tick(); // Simulate the asynchronous passage of time

    //   expect(batteryRangeControllerService.getJobsByAlgorithmIdAndDatSetIdUsingGET).toHaveBeenCalledWith('test-id', 'test-algorithm');
    //   expect(component.rows).toEqual(['Job 1', 'Job 2']);
    //   expect(component.totalRowCount).toBe(2);
    //   expect(component.paginatedRows.length).toBeGreaterThan(0);
    // }));

    it('should handle empty data from service call', fakeAsync(() => {
      const mockResponse = new HttpResponse({
        body: {
          content: []
        },
        status: 200
      });

      batteryRangeControllerService.getJobsByAlgorithmIdAndDatSetIdUsingGET.and.returnValue(of(mockResponse));
      component.dataSetId = 'test-id';
      component.selectedAlgorithm = 'test-algorithm';
      component.getData();

      tick(); // Simulate the asynchronous passage of time

      expect(batteryRangeControllerService.getJobsByAlgorithmIdAndDatSetIdUsingGET).toHaveBeenCalledWith('test-id', 'test-algorithm');
      expect(component.rows).toEqual([]);
      expect(component.totalRowCount).toBe(0);
      expect(component.paginatedRows.length).toBe(0);
    }));
  });

  // describe('sort', () => {
  //   it('should call sortAscObj and update paginatedRows for ascending sort', fakeAsync(() => {
  //     component.rows = [
  //       { job: 'Job B' },
  //       { job: 'Job A' }
  //     ];
  //     component.selectedPageSize = 10; // Adjust as needed
  //     component.PAGES = 1; // Simulate a page count

  //     const event = {
  //       sorts: [{ dir: 'asc', prop: 'job' }]
  //     };

  //     const processPagesSpy = spyOn(PaginationComponent, 'processPages').and.callThrough();
      
  //     component.sort(event);

  //     tick(); // Simulate the asynchronous passage of time

  //     expect(sortAscObjSpy).toHaveBeenCalledWith([{ job: 'Job B' }, { job: 'Job A' }], 'job');
  //     expect(component.rows).toEqual([{ job: 'Job A' }, { job: 'Job B' }]);
  //     expect(processPagesSpy).toHaveBeenCalledWith([{ job: 'Job A' }, { job: 'Job B' }], component.PAGES, component.selectedPageSize);
  //     expect(component.paginatedRows).toEqual(processPagesSpy.calls.mostRecent().returnValue);
  //     expect(component.PAGES).toBe(component.paginatedRows.length);
  //     expect(component.CURR_PAGE).toBe(1);
  //   }));

  //   it('should call sortDescObj and update paginatedRows for descending sort', fakeAsync(() => {
  //     component.rows = [
  //       { job: 'Job A' },
  //       { job: 'Job B' }
  //     ];
  //     component.selectedPageSize = 10; // Adjust as needed
  //     component.PAGES = 1; // Simulate a page count

  //     const event = {
  //       sorts: [{ dir: 'desc', prop: 'job' }]
  //     };

  //     const processPagesSpy = spyOn(PaginationComponent, 'processPages').and.callThrough();
      
  //     component.sort(event);

  //     tick(); // Simulate the asynchronous passage of time

  //     expect(sortDescObjSpy).toHaveBeenCalledWith([{ job: 'Job A' }, { job: 'Job B' }], 'job');
  //     expect(component.rows).toEqual([{ job: 'Job B' }, { job: 'Job A' }]);
  //     expect(processPagesSpy).toHaveBeenCalledWith([{ job: 'Job B' }, { job: 'Job A' }], component.PAGES, component.selectedPageSize);
  //     expect(component.paginatedRows).toEqual(processPagesSpy.calls.mostRecent().returnValue);
  //     expect(component.PAGES).toBe(component.paginatedRows.length);
  //     expect(component.CURR_PAGE).toBe(1);
  //   }));
  // });
  describe('sort', () => {
    beforeEach(() => {
      component.rows = [
        { job: 'Job B', date: '2023-01-02' },
        { job: 'Job A', date: '2023-01-01' },
        { job: 'Job C', date: '2023-01-03' }
      ];
      component.PAGES = 1;
      component.selectedPageSize = 10;
      spyOn(PaginationComponent, 'processPages').and.callThrough();
    });

    it('should sort in ascending order', () => {
      const event = { sorts: [{ dir: 'asc', prop: 'job' }] };
      
      component.sort(event);
      
      expect(component.paginatedRows[0]).toEqual([
        { job: 'Job A', date: '2023-01-01' },
        { job: 'Job B', date: '2023-01-02' },
        { job: 'Job C', date: '2023-01-03' }
      ]);
      expect(PaginationComponent.processPages).toHaveBeenCalledWith(
        [
          { job: 'Job A', date: '2023-01-01' },
          { job: 'Job B', date: '2023-01-02' },
          { job: 'Job C', date: '2023-01-03' }
        ],
        1,
        10
      );
      expect(component.PAGES).toBe(1);
      expect(component.CURR_PAGE).toBe(1);
    });

    it('should sort in descending order', () => {
      const event = { sorts: [{ dir: 'desc', prop: 'job' }] };
      
      component.sort(event);
      
      expect(component.paginatedRows[0]).toEqual([
        { job: 'Job C', date: '2023-01-03' },
        { job: 'Job B', date: '2023-01-02' },
        { job: 'Job A', date: '2023-01-01' }
      ]);
      expect(PaginationComponent.processPages).toHaveBeenCalledWith(
        [
          { job: 'Job C', date: '2023-01-03' },
          { job: 'Job B', date: '2023-01-02' },
          { job: 'Job A', date: '2023-01-01' }
        ],
        1,
        10
      );
      expect(component.PAGES).toBe(1);
      expect(component.CURR_PAGE).toBe(1);
    });

    it('should handle sorting with empty rows', () => {
      component.rows = [];
      const event = { sorts: [{ dir: 'asc', prop: 'job' }] };
      
      component.sort(event);
      
      expect(component.paginatedRows).toEqual([]);
      expect(PaginationComponent.processPages).toHaveBeenCalledWith([], 1, 10);
      expect(component.PAGES).toBe(0);
      expect(component.CURR_PAGE).toBe(1);
    });

    it('should handle sorting with single item', () => {
      component.rows = [{ job: 'Single Job', date: '2023-01-01' }];
      const event = { sorts: [{ dir: 'asc', prop: 'job' }] };
      
      component.sort(event);
      
      expect(component.paginatedRows[0]).toEqual([{ job: 'Single Job', date: '2023-01-01' }]);
      expect(PaginationComponent.processPages).toHaveBeenCalledWith([{ job: 'Single Job', date: '2023-01-01' }], 1, 10);
      expect(component.PAGES).toBe(1);
      expect(component.CURR_PAGE).toBe(1);
    });

    it('should handle sorting with multiple pages', () => {
      component.rows = Array.from({ length: 25 }, (_, i) => ({ job: `Job ${i}`, date: `2023-01-${i + 1}` }));
      component.selectedPageSize = 10;
      const event = { sorts: [{ dir: 'desc', prop: 'job' }] };
      
      component.sort(event);
      
      expect(component.paginatedRows.length).toBe(3);
      expect(component.paginatedRows[0].length).toBe(10);
      expect(component.paginatedRows[1].length).toBe(10);
      expect(component.paginatedRows[2].length).toBe(5);
      expect(PaginationComponent.processPages).toHaveBeenCalledWith(jasmine.any(Array), 1, 10);
      expect(component.PAGES).toBe(3);
      expect(component.CURR_PAGE).toBe(1);
    });
  });

  describe('sortAscObj', () => {
    it('should sort strings in ascending order', () => {
      const list = [{ name: 'John' }, { name: 'Alice' }, { name: 'Bob' }];
      const result = component.sortAscObj(list, 'name');
      expect(result).toEqual([{ name: 'Alice' }, { name: 'Bob' }, { name: 'John' }]);
    });

    it('should sort numbers in ascending order', () => {
      const list = [{ age: 30 }, { age: 20 }, { age: 25 }];  
      const result = component.sortAscObj(list, 'age');
      expect(result).toEqual([{ age: 20 }, { age: 25 }, { age: 30 }]);
    });
  });

  describe('sortDescObj', () => {
    it('should sort strings in descending order', () => {
      const list = [{ name: 'John' }, { name: 'Alice' }, { name: 'Bob' }];
      const result = component.sortDescObj(list, 'name');
      expect(result).toEqual([{ name: 'John' }, { name: 'Bob' }, { name: 'Alice' }]);  
    });

    it('should sort numbers in descending order', () => {
      const list = [{ age: 30 }, { age: 20 }, { age: 25 }];
      const result = component.sortDescObj(list, 'age');
      expect(result).toEqual([{ age: 30 }, { age: 25 }, { age: 20 }]);
    });
  });
});
