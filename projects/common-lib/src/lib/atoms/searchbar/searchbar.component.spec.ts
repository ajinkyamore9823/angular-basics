import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchbarComponent } from './searchbar.component';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('SearchbarComponent', () => {
  let component: SearchbarComponent;
  let fixture: ComponentFixture<SearchbarComponent>;
  let intercomServiceMock: jasmine.SpyObj<IntercomService>;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;

  beforeEach(async () => {
    intercomServiceMock = jasmine.createSpyObj('IntercomService', ['getPersist']);
    localStorageServiceMock = jasmine.createSpyObj('LocalStorageService', ['getItem']);

    await TestBed.configureTestingModule({
      declarations: [SearchbarComponent],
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

  it('should emit afterSearch event with selected item', () => {
    spyOn(component.afterSearch, 'emit');
    component.content = [{ name: 'John', age: 30 }, { name: 'Jane', age: 25 }];
    component.searchLabels = ['name'];
    component.updateSearchModel('John');
    expect(component.afterSearch.emit).toHaveBeenCalledWith({
      search: 'John',
      value: [{ name: 'John', age: 30 }],
      selectedItem: { name: 'John', age: 30 }
    });
  });

  it('should handle empty search text', () => {
    component.content = [{ name: 'John', age: 30 }];
    component.searchLabels = ['name'];
    component.updateSearchModel('');
    expect(component.filteredContents).toEqual([]);
  });

  // it('should get selectedModule from localStorage', () => {
  //   const mockSelectedModule = { id: 1, name: 'Test Module' };
  //   localStorageServiceMock.getItem.and.returnValue(JSON.stringify(mockSelectedModule));
  //   component.ngOnInit();
  //   expect(component.selectedModule).toEqual(mockSelectedModule);
  // });

  // it('should handle null selectedModule from localStorage', () => {
  //   localStorageServiceMock.getItem.and.returnValue(null);
  //   component.ngOnInit();
  //   expect(component.selectedModule).toBeNull();
  // });

  it('should initialize filterDataKeys with all keys if searchLabels is empty', () => {
    component.content = [{ name: 'John', age: 30, city: 'New York' }];
    component.searchLabels = [];
    localStorageServiceMock.getItem.and.returnValue(null);
    component.ngOnInit();
    expect(component.filterDataKeys).toEqual(['name', 'age', 'city']);
  });

  // it('should get selectedVIN from IntercomService', () => {
  //   const mockSelectedVIN = 'ABC123';
  //   intercomServiceMock.getPersist.and.returnValue(mockSelectedVIN);
  //   localStorageServiceMock.getItem.and.returnValue(null);
  //   component.ngOnInit();
  //   expect(intercomServiceMock.getPersist).toHaveBeenCalledWith('selectedVIN');
  // });

  // it('should handle null selectedVIN from IntercomService', () => {
  //   intercomServiceMock.getPersist.and.returnValue(null);
  //   localStorageServiceMock.getItem.and.returnValue(null);
  //   component.ngOnInit();
  //   expect(intercomServiceMock.getPersist).toHaveBeenCalledWith('selectedVIN');
  // });

  it('should initialize filterDataKeys with searchLabels if not empty', () => {
    component.content = [{ name: 'John', age: 30, city: 'New York' }];
    component.searchLabels = ['name', 'city'];
    localStorageServiceMock.getItem.and.returnValue(null);
    component.ngOnInit();
    expect(component.filterDataKeys).toEqual(['name', 'city']);
  });

  it('should update filteredContents when searchModel changes', () => {
    component.content = [
      { name: 'John', age: 30 },
      { name: 'Jane', age: 25 },
      { name: 'Alice', age: 35 }
    ];
    component.searchLabels = ['name'];
    component.searchModel = 'jo';
    component.ngOnChanges({
      searchModel: {
        currentValue: 'jo',
        previousValue: '',
        firstChange: false,
        isFirstChange: () => false
      }
    });
    expect(component.filteredContents).toEqual([{ name: 'John', age: 30 }]);
  });

  it('should not update filteredContents when searchModel is empty', () => {
    component.content = [
      { name: 'John', age: 30 },
      { name: 'Jane', age: 25 }
    ];
    component.searchLabels = ['name'];
    component.searchModel = '';
    component.ngOnChanges({
      searchModel: {
        currentValue: '',
        previousValue: 'jo',
        firstChange: false,
        isFirstChange: () => false
      }
    });
    expect(component.filteredContents).toBeNull();
  });

  it('should match search text case-insensitively', () => {
    component.content = [
      { name: 'John', age: 30 },
      { name: 'jane', age: 25 },
      { name: 'ALICE', age: 35 }
    ];
    component.searchLabels = ['name'];
    component.updateSearchModel('j');
    expect(component.filteredContents).toEqual([
      { name: 'John', age: 30 },
      { name: 'jane', age: 25 }
    ]);
  });

  it('should match search text across multiple fields', () => {
    component.content = [
      { name: 'John', city: 'New York' },
      { name: 'Jane', city: 'Los Angeles' },
      { name: 'Alice', city: 'Chicago' }
    ];
    component.searchLabels = ['name', 'city'];
    component.updateSearchModel('o');
    expect(component.filteredContents).toEqual([
      { name: 'John', city: 'New York' },
      { name: 'Jane', city: 'Los Angeles' },
      { name: 'Alice', city: 'Chicago' }
    ]);
  });

  it('should initialize filterDataKeys with all keys if searchLabels is empty', () => {
    component.searchLabels = [];
    component.content = [
      { name: 'John', age: 30, city: 'New York' },
      { name: 'Jane', age: 25, city: 'Los Angeles' }
    ];
    component.updateSearchModel('');
    expect(component.filterDataKeys).toEqual(['name', 'age', 'city']);
  });
});