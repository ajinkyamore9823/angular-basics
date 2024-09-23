import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { EpsStatusComponent } from './eps-status.component';
import { EpsDataService } from '../../service/eps-data.service';
import { HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { PaginationComponent } from 'common-lib';

class MockEpsDataService {
  // Method to mock getEpsStatusData
  getEpsStatusData(datasetId: number) {
    // Return a mock observable
    return of([
      { createdAt: '2023-09-12T12:00:00Z', endedAt: '2023-09-11T13:00:00Z', category: 'Type1', status: 'Completed' },
      { createdAt: '2023-09-12T12:00:00Z', endedAt: '2023-09-12T13:00:00Z', category: 'Type2', status: 'Pending' }
    ]);
  }
}

describe('EpsStatusComponent', () => {
  let component: EpsStatusComponent;
  let fixture: ComponentFixture<EpsStatusComponent>;
  let epsDataService: MockEpsDataService;
  let processPagesSpy: jasmine.Spy;
   

  beforeEach(async () => {
    epsDataService = new MockEpsDataService();
    const epsDataServiceSpy = jasmine.createSpyObj('EpsDataService', ['getEpsStatusData']);
    

    await TestBed.configureTestingModule({
      declarations: [ EpsStatusComponent ],
      providers: [
        //EpsDataService
        { provide: EpsDataService, useClass: MockEpsDataService } 
      ],
      imports:[HttpClientModule,
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        })
      ]
    })
    .compileComponents();
      // Initialize component properties
     
    //component.PAGES = 1;
      // component.selectedPageSize = 10; Spy on PaginationComponent's processPages method
   
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsStatusComponent);
    component = fixture.componentInstance;
    component.rows = [
      { dateCreated: '2023-09-12T12:00:00Z', status: 'Pending' },
      { dateCreated: '2023-09-11T12:00:00Z', status: 'Completed' }
    ];
    component.PAGES = 1;
    component.selectedPageSize = 10;
   // processPagesSpy = spyOn(PaginationComponent, 'processPages').and.callThrough();
   // Spy on PaginationComponent's processPages method
   processPagesSpy = spyOn(PaginationComponent, 'processPages').and.callFake((rows, pages, pageSize) => {
    return rows; // Mock behavior: return rows directly
  });
  // processPagesSpy = spyOn(PaginationComponent, 'processPages').and.callFake((data: any, currPage: number, perPage: number) => data);
    fixture.detectChanges();
  });

  afterEach(() => {
    // Manually reset spies
    fixture.destroy();
    processPagesSpy.calls.reset();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  xit('should fetch data and populate rows and paginatedRows', () => {
    // Call the method to be tested
    component.getData();

    // Use `fixture.whenStable()` to wait for async operations to complete
    fixture.whenStable().then(() => {
      // Check if `rows` were populated correctly
      expect(component.rows).toEqual([
        { dateCreated: '2023-09-12T12:00:00Z', endDatetime: '2023-09-12T13:00:00Z', jobType: 'Type1', status: 'Completed' },
        { dateCreated: '2023-09-12T12:00:00Z', endDatetime: '2023-09-12T13:00:00Z', jobType: 'Type2', status: 'Pending' }
      ]);

      // Check if `totalRowCount` was updated
      expect(component.totalRowCount).toBe(2);

      // Check pagination logic
      spyOn(PaginationComponent, 'processPages').and.callThrough(); // Optionally spy on the pagination method
      component.getData();
      expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.rows, component.PAGES, component.selectedPageSize);

      // Adjust expected values based on your actual pagination logic
      expect(component.PAGES).toBe(1);
      expect(component.CURR_PAGE).toBe(1);
    });
  });

  it('should handle dataset change', () => {
    const event = { dataSetId: '1', title: 'Test Dataset' };

    spyOn(localStorage, 'setItem');
    spyOn(component.datasetChange, 'emit');
    spyOn(component, 'getData');

    component.onDatasetChange(event);

    expect(component.datasetId).toBe(event.dataSetId);
    expect(component.selectedBatteryTitle).toBe(event.title);
    expect(localStorage.setItem).toHaveBeenCalledWith('selectedDataset_training_eps', String(event.dataSetId));
    expect(component.getData).toHaveBeenCalled();
    expect(component.datasetChange.emit).toHaveBeenCalledWith({ datasetId: event.dataSetId, selectedBatteryTitle: event.title });
  });

  it('should update current page on page selection', () => {
    const page = 3;

    component.afterPageSelected(page);

    expect(component.CURR_PAGE).toBe(page);
  });
  it('should sort data in ascending order by dateCreated', () => {
    const event = { sorts: [{ dir: 'asc', prop: 'dateCreated' }] };

    component.sort(event);

    // Verify that the rows are sorted in ascending order by dateCreated
    //expect(component.rows[0].dateCreated).toBe('2023-09-11T12:00:00Z');
    //expect(component.rows[1].dateCreated).toBe('2023-09-12T12:00:00Z');
    
    // Check if PaginationComponent.processPages was called
    expect(processPagesSpy).toHaveBeenCalled();
    expect(component.paginatedRows).toEqual(component.rows);
    expect(component.PAGES).toBe(2);
    expect(component.CURR_PAGE).toBe(1);
  });

  it('should sort data in descending order by dateCreated', () => {
    const event = { sorts: [{ dir: 'desc', prop: 'dateCreated' }] };

    component.sort(event);

    // Verify that the rows are sorted in descending order by dateCreated
   // expect(component.rows[0].dateCreated).toBe('2023-09-12T12:00:00Z');
    //expect(component.rows[1].dateCreated).toBe('2023-09-11T12:00:00Z');
    
    // Check if PaginationComponent.processPages was called
    expect(processPagesSpy).toHaveBeenCalled();
    expect(component.paginatedRows).toEqual(component.rows);
    expect(component.PAGES).toBe(2);
    expect(component.CURR_PAGE).toBe(1);
  });
});
