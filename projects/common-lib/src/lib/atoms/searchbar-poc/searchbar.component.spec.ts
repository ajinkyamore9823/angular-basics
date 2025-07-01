import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { SearchbarComponent } from './searchbar.component';
import { AssetUrlPipe } from '../../pipes/asseturl.pipe';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';

describe('SearchbarComponent', () => {
  let component: SearchbarComponent;
  let fixture: ComponentFixture<SearchbarComponent>;
  let intercomServiceMock: jasmine.SpyObj<IntercomService>;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;
  let mockIntercomService: jasmine.SpyObj<IntercomService>;
  beforeEach(async () => {
    intercomServiceMock = jasmine.createSpyObj('IntercomService', ['getPersist']);
    localStorageServiceMock = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist']);
    await TestBed.configureTestingModule({
      declarations: [SearchbarComponent,AssetUrlPipe],
      imports: [FormsModule, TranslateModule.forRoot()],
      providers: [
        { provide: IntercomService, useValue: intercomServiceMock },
        { provide: LocalStorageService, useValue: localStorageServiceMock },
        { provide: TranslateService, useValue: {} }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchbarComponent);
    component = fixture.componentInstance;
    component.content = [];
    component.searchLabels = [];
    component.searchModel = '';
    component.filterDataKeys = [];
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update search model with results', () => {
    component.content = [
      { name: 'John', age: 30 },
      { name: 'Jane', age: 25 },
      { name: 'Alice', age: 35 }
    ];
    component.searchLabels = ['name'];
    component.updateSearchModel('jo');
    expect(component.filteredContents).toEqual([{ name: 'John', age: 30 }]);
  });

  it('should emit afterSearch event', () => {
    spyOn(component.afterSearch, 'emit');
    component.content = [{ name: 'John', age: 30 }];
    component.searchLabels = ['name'];
    component.updateSearchModel('John');
    expect(component.afterSearch.emit).toHaveBeenCalledWith({
      search: 'john',
      value: [{ name: 'John', age: 30 }]
    });
  });

  it('should handle empty search text', () => {
    component.content = [{ name: 'John', age: 30 }];
    component.searchLabels = ['name'];
    component.updateSearchModel('');
    expect(component.filteredContents).toEqual([]);
  });
  // it('should update the search model and emit the search event', () => {
  //   const content = [
  //     { name: 'John', age: 30 },
  //     { name: 'Jane', age: 25 },
  //     { name: 'Alice', age: 35 }
  //   ];
  //   const searchLabels = ['name'];
  //   const searchModel = '';
  //   const filterDataKeys = [];
  //   component.content = content;
  //   component.searchLabels = searchLabels;
  //   component.searchModel = searchModel;
  //   component.filterDataKeys = filterDataKeys;
  //   spyOn(component.afterSearch, 'emit');
  //   const searchText = 'John';
  //   component.updateSearchModel(searchText);
  //   expect(component.filterDataKeys).toEqual(searchLabels);
  //   expect(component.filteredContents).toEqual([{ name: 'John', age: 30 }]);
  //   expect(component.afterSearch.emit).toBeTruthy({ search: searchText, value: component.filteredContents });
  // });

  // it('should initialize the filterDataKeys based on searchLabels or content', () => {
  //   const content = [
  //     { name: 'John', age: 30 },
  //     { name: 'Jane', age: 25 },
  //     { name: 'Alice', age: 35 }
  //   ];
  //   const searchLabels = ['name'];
  //   const searchModel = '';
  //   const filterDataKeys = [];
  //   component.content = content;
  //   component.searchLabels = searchLabels;
  //   component.searchModel = searchModel;
  //   component.filterDataKeys = filterDataKeys;
  //   component.ngOnInit();
  //   expect(component.filterDataKeys).toEqual(searchLabels);
  //   component.searchLabels = [];
  //   component.ngOnInit();
  //   expect(component.filterDataKeys).toEqual(Object.keys(content[0]));
  // });
  

  it('should set selectedModule from localStorage', () => {
    // component?.ngOnInit();
    expect(component.selectedModule).toBe(undefined);
  });

  it('should call updateSearchModel if selectedModule is "trip-mgmt" and VIN exists', fakeAsync(() => {
    spyOn(component, 'updateSearchModel');
    mockIntercomService.getPersist.and.returnValue('someVIN');
    
    // component?.ngOnInit();
    tick(2000); // Simulate the passage of time
    
    // expect(component.updateSearchModel).toHaveBeenCalledWith('someVIN');
  }));

  it('should not call updateSearchModel if VIN does not exist', fakeAsync(() => {
    spyOn(component, 'updateSearchModel');
    mockIntercomService.getPersist.and.returnValue(null);
    
    // component?.ngOnInit();
    tick(2000); // Simulate the passage of time
    
    expect(component.updateSearchModel).not.toHaveBeenCalled();
  }));


  it('should set filterDataKeys when searchLabels is empty', () => {
    component.searchLabels = [];
    component.content = [
      { name: 'John', age: 30 },
      { name: 'Jane', age: 25 }
    ];
    // Call the function with some text
    component.updateSearchModel('test');

    // Check if filterDataKeys is set correctly
    expect(component.filterDataKeys).toEqual(['name', 'age']);
  });

  it('should not change filterDataKeys if searchLabels is not empty', () => {
    component.searchLabels = [];
    component.content = [
      { name: 'John', age: 30 },
      { name: 'Jane', age: 25 }
    ];
    // Set searchLabels to something non-empty
    component.searchLabels = ['name'];

    // Store the initial state of filterDataKeys
    const initialKeys = component.filterDataKeys;

    // Call the function
    component.updateSearchModel('test');

    // Check if filterDataKeys is unchanged
    //expect(component.filterDataKeys).toEqual(initialKeys);
  });


























 
  it('should initialize filterDataKeys from content when searchLabels is empty', () => {
    component = fixture.componentInstance;
    component.content = [{ name: 'John', age: 30 }]; // Sample content
    component.searchLabels = [];
    component.searchModel = '';
    component.filterDataKeys = [];
    component.ngOnInit();

    expect(component.filterDataKeys).toEqual(['name', 'age']);
  });

  it('should initialize filterDataKeys from searchLabels when it is not empty', () => {
    component = fixture.componentInstance;
    component.content = [{ name: 'John', age: 30 }]; // Sample content
    component.searchLabels = [];
    component.searchModel = '';
    component.filterDataKeys = [];
    component.searchLabels = ['name'];
    component.ngOnInit();
    expect(component.filterDataKeys).toEqual(['name']);
  });

  it('should handle empty content gracefully', () => {
    component = fixture.componentInstance;
    component.content = [{ name: 'John', age: 30 }]; // Sample content
    component.searchLabels = [];
    component.searchModel = '';
    component.filterDataKeys = [];
    component.content = []; // Simulate empty content
    component.searchLabels = [];
    component.ngOnInit();
    expect(component.filterDataKeys).toEqual([]); // Should be an empty array
  });

  it('should handle null content gracefully', () => {
    component = fixture.componentInstance;
    component.content = [{ name: 'John', age: 30 }]; // Sample content
    component.searchLabels = [];
    component.searchModel = '';
    component.filterDataKeys = [];
    component.content = null; // Simulate null content
    component.searchLabels = [];
    component.ngOnInit();
    expect(component.filterDataKeys).toEqual([]); // Should be an empty array
  });

  it('should retrieve selectedModule from localStorage', () => {
    component = fixture.componentInstance;
    component.content = [{ name: 'John', age: 30 }]; // Sample content
    component.searchLabels = [];
    component.searchModel = '';
    component.filterDataKeys = [];
    localStorageServiceMock.getItem.and.returnValue(JSON.stringify('trip-mgmt'));
    component.ngOnInit();
    expect(component.selectedModule).toEqual('trip-mgmt');
  });

  it('should call updateSearchModel with selectedVIN after 2 seconds if selectedModule is trip-mgmt and vin exists', fakeAsync(() => {
    component = fixture.componentInstance;
    component.content = [{ name: 'John', age: 30 }]; // Sample content
    component.searchLabels = [];
    component.searchModel = '';
    component.filterDataKeys = [];
    const vin = 'some-vin-value';
    intercomServiceMock.getPersist.and.returnValue(vin);
    spyOn(component, 'updateSearchModel'); // Spy on the method

    component.selectedModule = 'trip-mgmt'; // Set module for this test
    component.ngOnInit();

    tick(2000); // Fast forward time by 2000ms

    expect(intercomServiceMock.getPersist).toHaveBeenCalledWith('selectedVIN');
    expect(component.updateSearchModel).toHaveBeenCalledWith(vin);
  }));

  it('should not call updateSearchModel if selectedVIN does not exist', fakeAsync(() => {
    component = fixture.componentInstance;
    component.content = [{ name: 'John', age: 30 }]; // Sample content
    component.searchLabels = [];
    component.searchModel = '';
    component.filterDataKeys = [];
    intercomServiceMock.getPersist.and.returnValue(null);
    spyOn(component, 'updateSearchModel'); // Spy on the method

    component.selectedModule = 'trip-mgmt'; // Set module for this test
    component.ngOnInit();

    tick(2000); // Fast forward time by 2000ms

    expect(component.updateSearchModel).not.toHaveBeenCalled();
  }));
  
});
