import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { PackagesScreenComponent } from './packages-screen.component';
import { PackageVersionResourceService, DeviceControllerService, FileUploadRequestResourceService, PackageDataResourceService, AccountResourceService, } from 'api-lib';
import { ErrorHandlingService, IntercomService, MenuService, LocalStorageService,PaginationComponent } from 'common-lib';
import { MatSnackBarModule } from '@angular/material/snack-bar';

class MockRouter {
  navigateByUrl(url: string) { return url; }
}

class MockPackageVersionResourceService {
  getPackageVersionBySearchCriteriaUsingPOST() { return of({ content: [] }); }
}

class MockDeviceControllerService {
  getDevicesWithPkgVersionIdUsingGET() { return of({ content: [] }); }
}

class MockFileUploadRequestResourceService {
  downloadPackageUsingGET() { return of({ downloadUrl: '' }); }
}

class MockPackageDataResourceService {
  updateStatusForMultiplePackageDataUsingPUT() { return of({}); }
}

class MockAccountResourceService {
  getAccountDetailsUsingGET() { return of({ authorities: [] }); }
}

class MockIntercomService {
  setComponentState() {}
  getISub() { return of({ customerId: 1 }); }
  setSelectedModule() {}
  getPersist() { return 0; }
  showToaster() {}
}

class MockErrorHandlingService {}
class MockMenuService {
  getClickedMenuItemAuthorities() { return []; }
}
class MockLocalStorageService {
  getItem() { return null; }
}

describe('PackagesScreenComponent', () => {
  let component: PackagesScreenComponent;
  let fixture: ComponentFixture<PackagesScreenComponent>;
  let paginationSpy: jasmine.Spy;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PackagesScreenComponent,PaginationComponent],
      imports: [
        HttpClientTestingModule,
        MatDialogModule,
        RouterModule.forRoot([]),
        MatSnackBarModule,
        TranslateModule.forRoot()
      ],
      providers: [TranslateService,
        { provide: Router, useClass: MockRouter },
        { provide: PackageVersionResourceService, useClass: MockPackageVersionResourceService },
        { provide: DeviceControllerService, useClass: MockDeviceControllerService },
        { provide: FileUploadRequestResourceService, useClass: MockFileUploadRequestResourceService },
        { provide: PackageDataResourceService, useClass: MockPackageDataResourceService },
        { provide: AccountResourceService, useClass: MockAccountResourceService },
        { provide: IntercomService, useClass: MockIntercomService },
        { provide: ErrorHandlingService, useClass: MockErrorHandlingService },
        { provide: MenuService, useClass: MockMenuService },
        { provide: LocalStorageService, useClass: MockLocalStorageService },
        MatDialog
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackagesScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
     // Initialize component properties
     component.content = [
      { Name: 'Item One', Description: 'Description One', 'Target Device': 'Device A' },
      { Name: 'Item Two', Description: 'Description Two', 'Target Device': 'Device B' },
      { Name: 'Item Three', Description: 'Description Three', 'Target Device': 'Device A' }
    ];
    component.PAGES = 2; // Example value
    component.selectedPageSize = 2; // Example value

    paginationSpy = spyOn(PaginationComponent, 'processPages').and.callFake((data: any, currPage: number, perPage: number) => data);

  });

  it('should create', () => {
    console.log(component)
    expect(component).toBeTruthy();
  });

  it('should call onUploadFileClicked and navigate to the correct URL', () => {
    spyOn(component['router'], 'navigateByUrl');
    component.onUploadFileClicked();
    expect(component['router'].navigateByUrl).toHaveBeenCalledWith('/screens/software-management/new');
  });

  it('should call onCreateBundleClicked and navigate to the correct URL', () => {
    spyOn(component['router'], 'navigateByUrl');
    component.onCreateBundleClicked();
    expect(component['router'].navigateByUrl).toHaveBeenCalledWith('/screens/software-management/binary');
  });

  it('should set the correct value of show based on selectedRow and element', () => {
    // Scenario 1: selectedRow matches element
    const element1 = { Id: 1 };
    component.selectedRow = element1;
    component.showCalender(element1);
    expect(component.show).toBe(element1.Id);

    // Scenario 2: selectedRow does not match element
    const element2 = { Id: 2 };
    component.selectedRow = element1; // This should not match element2
    component.showCalender(element2);
    expect(component.show).toBe(0);

    // Scenario 3: selectedRow is undefined
    const element3 = { Id: 3 };
    component.selectedRow = undefined;
    component.showCalender(element3);
    expect(component.show).toBe(0);

    // Scenario 4: element.Id is undefined
    const element4 = { Id: undefined };
    component.selectedRow = element4;
    component.showCalender(element4);
    expect(component.show).toBeUndefined();
  });

  
  it('should correctly toggle the selection of an element and update selectedItems', () => {
    // Scenario 1: Element is initially not selected
    const element1 = { isSelected: false };
    component.toggleSelection(element1);

    expect(element1.isSelected).toBe(true);
    expect(component.selectedItems).toContain(element1);

    // Scenario 2: Element is now selected; toggle again to deselect
    component.toggleSelection(element1);

    expect(element1.isSelected).toBe(false);
    expect(component.selectedItems).not.toContain(element1);

    // Scenario 3: Element is initially selected
    const element2 = { isSelected: true };
    component.selectedItems = [element2];
    component.toggleSelection(element2);

    expect(element2.isSelected).toBe(false);
    expect(component.selectedItems).not.toContain(element2);

    // Scenario 4: Element was deselected in Scenario 3; toggle again to select
    component.toggleSelection(element2);

    expect(element2.isSelected).toBe(true);
    expect(component.selectedItems).toContain(element2);
  });

  it('should correctly determine if any checkbox is selected', () => {
    // Test when items are selected
    component.selectedItems = [1, 2, 3];
    expect(component.anyCheckboxSelected()).toBe(true);

    // Test when no items are selected
    component.selectedItems = [];
    expect(component.anyCheckboxSelected()).toBe(false);
  });

  it('should return true if the status is "pending" (case insensitive)', () => {
    // Test cases for different status values
    expect(component.isCheckboxVisible('pending')).toBe(true);
    expect(component.isCheckboxVisible('Pending')).toBe(true);
    expect(component.isCheckboxVisible('PENDING')).toBe(true);
    
    // Test cases for statuses that should return false
    expect(component.isCheckboxVisible('approved')).toBe(false);
    expect(component.isCheckboxVisible('rejected')).toBe(false);
    expect(component.isCheckboxVisible('')).toBe(false);
    expect(component.isCheckboxVisible('random')).toBe(false);
  });

  it('should return the correct circle styles based on status', () => {
    // Mock getStatusColor method
    spyOn(component, 'getStatusColor').and.callFake((status: string) => {
      const colorMap: { [key: string]: string } = {
        'success': 'green',
        'error': 'red',
        'warning': 'yellow'
      };
      return colorMap[status] || null;
    });

    // Test cases
    expect(component.getCircleStyles('success')).toBe('width: 12px; height: 12px; border-radius: 50%; background-color: green; margin-right: 10px;');
    expect(component.getCircleStyles('error')).toBe('width: 12px; height: 12px; border-radius: 50%; background-color: red; margin-right: 10px;');
    expect(component.getCircleStyles('warning')).toBe('width: 12px; height: 12px; border-radius: 50%; background-color: yellow; margin-right: 10px;');
    expect(component.getCircleStyles('unknown')).toBe('');
  });

  it('should update dataSource based on selected page size', () => {
    const newPageSize = 3;
    const event = { value: newPageSize };

    component.afterSelectingPageSize(event);

    // Check if the processPages method was called with the correct parameters
    expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.content, component.PAGES, newPageSize);
    
    // Verify that dataSource is updated based on the new page size
    const expectedDataSource = component.content.slice(0, newPageSize);
    expect(component.dataSource).toEqual(expectedDataSource);
  });
  
  it('should update displayedColumns based on dropdown selection', () => {
    const event = 'Column1,Column2';
    component.afterSelectingDropdown(event);
    expect(component.displayedColumns).toEqual(['Column1', 'Column2']);
  });

  it('should reset to default columns if no event value', () => {
    component.afterSelectingDropdown(null);
    expect(component.displayedColumns).toEqual(component.defaultDisplayedColumn);
  });

  it('should return the correct color for a given status', () => {
    expect(component.getStatusColor('pending')).toBe('#FFBF00');
    expect(component.getStatusColor('approved')).toBe('#00B918');
    expect(component.getStatusColor('rejected')).toBe('#DF1E16');
  });

  it('should return gray for an unknown status', () => {
    expect(component.getStatusColor('unknown')).toBe('gray');
    expect(component.getStatusColor('')).toBe('gray');
  });


  it('should call onApproveClicked with selectedItems when approveButtonClick is called', () => {
    // Spy on the onApproveClicked method
    spyOn(component, 'onApproveClicked');

    // Set up some sample selectedItems
    component.selectedItems = [{ id: 1, name: 'Item 1' }, { id: 2, name: 'Item 2' }];

    // Call the method
    component.approveButtonClick();

    // Verify that onApproveClicked was called with the correct arguments
    expect(component.onApproveClicked).toHaveBeenCalledWith(component.selectedItems);
  });

  it('should call onRejectClicked with selectedItems when rejectButtonClick is called', () => {
    // Spy on the onRejectClicked method
    spyOn(component, 'onRejectClicked');

    // Set up some sample selectedItems
    component.selectedItems = [{ id: 1, name: 'Item 1' }, { id: 2, name: 'Item 2' }];

    // Call the method
    component.rejectButtonClick();

    // Verify that onRejectClicked was called with the correct arguments
    expect(component.onRejectClicked).toHaveBeenCalledWith(component.selectedItems);
  });
  

  it('should retrieve and process package data correctly', () => {
    component.getPackagesData();
    
    fixture.whenStable().then(() => {
      expect(component.content).toBeDefined();
      expect(component.content.length).toBe(2);
      
      // Check if the content is sorted by updatedOn in descending order
      expect(component.content[0].data.updatedOn).toBe('2024-08-05');
      expect(component.content[1].data.updatedOn).toBe('2023-07-01');
      
      // Check dataSource1 and dataSource if applicable
      expect(component.dataSource1).toEqual(component.content);
      
      // Assuming PaginationComponent.processPages is a static method
      const expectedDataSource = PaginationComponent.processPages(component.content, component.PAGES, component.PER_PAGE);
      expect(component.dataSource).toEqual(expectedDataSource);

      // Check pages and totalPackage
      expect(component.PAGES).toBe(expectedDataSource.length);
      expect(component.totalPackage).toBe(component.content.length);
    });
  });
});