import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatDialog, MatDialogModule,MatDialogRef } from '@angular/material/dialog';
import { Router, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, of, throwError } from 'rxjs';
import { PackagesScreenComponent } from './packages-screen.component';
import { PackageVersionResourceService, DeviceControllerService, FileUploadRequestResourceService, PackageDataResourceService, AccountResourceService, } from 'api-lib';
import { ErrorHandlingService, IntercomService, MenuService, LocalStorageService,PaginationComponent, TOASTER_TYPES,PopupComponent } from 'common-lib';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { Renderer2 } from '@angular/core';
import { PackageDataUpdateReqDTO } from 'api-lib/model/packageDataUpdateReqDTO';


class MockRouter {
  navigateByUrl(url: string) { return url }
}

class MockPackageVersionResourceService {
    // Spy for the getPackageVersionBySearchCriteriaUsingPOST method
    getPackageVersionBySearchCriteriaUsingPOST = jasmine.createSpy('getPackageVersionBySearchCriteriaUsingPOST')
    .and.returnValue(of({
      content: [] // Default mock response
    }));

  // Spy for the updatePackageVersionUsingPUT method
  updatePackageVersionUsingPUT = jasmine.createSpy('updatePackageVersionUsingPUT')
    .and.returnValue(of({})); // Default mock response  
}

class MockDeviceControllerService {
  getDevicesWithPkgVersionIdUsingGET() { return of({ content: [] }); }
}

class MockFileUploadRequestResourceService {
    downloadPackageUsingGET = jasmine.createSpy('downloadPackageUsingGET');
}

class MockAccountResourceService {
  getAccountDetailsUsingGET() { return of({ authorities: [] }); }
}

class MockIntercomService {
  setComponentState() {}
  getISub() { return of({ customerId: 1 }); }
  setSelectedModule() {}
  getPersist(key: string) {
    if (key === 'selectedCustomer') {
      return { customerId: 123 }; // Mocked customerId
    }
    return null;
  }
  //showToaster() {}
  setPersist = jasmine.createSpy('setPersist'); // Define setPersist as a spy
  showToaster = jasmine.createSpy('showToaster');
}

class MockErrorHandlingService {}
class MockMenuService {
  getClickedMenuItemAuthorities() { return []; }
}
class MockLocalStorageService {
  getItem() { return null; }
}


class MockFileUploadRequestService {
  downloadPackageUsingGET = jasmine.createSpy('downloadPackageUsingGET');
}

describe('PackagesScreenComponent', () => {
  let component: PackagesScreenComponent;
  let fixture: ComponentFixture<PackagesScreenComponent>;
  let paginationSpy: jasmine.Spy;
  let intercom: IntercomService;
  let translateService: TranslateService;
  let packageService: PackageVersionResourceService;
  let renderer: jasmine.SpyObj<Renderer2>;
  let mockFileUploadRequestService: MockFileUploadRequestService;
  const mockPackageDataService = jasmine.createSpyObj('PackageDataResourceService', ['updateStatusForMultiplePackageDataUsingPUT']);
  const mockDialog = jasmine.createSpyObj('MatDialog', ['open']);

  beforeEach(async () => {
     // Create a spy object for Renderer2
     const rendererSpy = jasmine.createSpyObj('Renderer2', ['createElement']);
     const dialogSpy = jasmine.createSpyObj('Dialog', ['open']);
     const mockDialogRef = {
      close: jasmine.createSpy('close')
    } as unknown as MatDialogRef<PopupComponent>; // Use type assertion

    dialogSpy.open.and.returnValue(mockDialogRef);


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
      //  { provide: TranslateService, useValue: MockTranslateService },
        { provide: Router, useClass: MockRouter },
        { provide: PackageVersionResourceService, useClass: MockPackageVersionResourceService },
        { provide: DeviceControllerService, useClass: MockDeviceControllerService },
        { provide: FileUploadRequestResourceService, useClass: MockFileUploadRequestResourceService },
        { provide: AccountResourceService, useClass: MockAccountResourceService },
        { provide: IntercomService, useClass: MockIntercomService },
        { provide: ErrorHandlingService, useClass: MockErrorHandlingService },
        { provide: MenuService, useClass: MockMenuService },
        { provide: LocalStorageService, useClass: MockLocalStorageService },
        { provide: Renderer2, useValue: rendererSpy },
        { provide: FileUploadRequestResourceService, useClass: MockFileUploadRequestService },
        { provide: MatDialog, useValue: mockDialog },
        { provide: PackageDataResourceService, useValue: mockPackageDataService },
       
      ]
    }).compileComponents();
    
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackagesScreenComponent);
    component = fixture.componentInstance;
    intercom = TestBed.inject(IntercomService);
    packageService = TestBed.inject(PackageVersionResourceService);
    translateService = jasmine.createSpyObj('TranslateService', ['instant']);
    mockFileUploadRequestService = TestBed.inject(FileUploadRequestResourceService) as unknown as MockFileUploadRequestService;
    renderer = TestBed.inject(Renderer2) as jasmine.SpyObj<Renderer2>;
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

  afterEach(() => {
    fixture.destroy();
    paginationSpy.calls.reset();
  });

  it('should create', () => {
    console.log(component)
    expect(component).toBeTruthy();
  });

  it('should set show to 0 when closeCalc is called', () => {
    // Initial state
    component.show = 1;
    // Call the method
    component.closeCalc({});
    // Assert that the property has been updated
    expect(component.show).toBe(0);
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


  it('should correctly sort dataSource1 by DATE in ascending and descending order, and by other properties', () => {
    // Test sorting by DATE in ascending order
    component.dataSource1 = [
      { DATE: '2024-08-05' },
      { DATE: '2023-07-01' }
    ];
    component.sort('DATE');
    expect(component.dataSource1[0].DATE).toBe('2023-07-01');
    expect(component.dataSource1[1].DATE).toBe('2024-08-05');

    // Test sorting by DATE in descending order
    component.isDesc = true; // Set descending order
    component.sort('DATE');
    expect(component.dataSource1[0].DATE).toBe('2024-08-05');
    expect(component.dataSource1[1].DATE).toBe('2023-07-01');

    // Test sorting by a non-DATE property in ascending order
    component.isDesc = false; // Reset to ascending order
    component.dataSource1 = [
      { name: 'John', age: 30 },
      { name: 'Alice', age: 25 }
    ];
    component.sort('age');
    expect(component.dataSource1[0].age).toBe(25);
    expect(component.dataSource1[1].age).toBe(30);

    // Test sorting by a non-DATE property in descending order
    component.isDesc = true; // Set descending order
    component.sort('age');
    expect(component.dataSource1[0].age).toBe(30);
    expect(component.dataSource1[1].age).toBe(25);

    // Test that dataSource is updated correctly after sorting
    expect(paginationSpy).toHaveBeenCalledWith(component.dataSource1, component.PAGES, component.PER_PAGE);
  });


  it('should map package details correctly', () => {
    // Test data
    const input = [
      {
        title: 'Package 1',
        description: 'Description 1',
        targetType: 'Type 1',
        packageApprovalStatus: 'Approved',
        activationTime: '2024-01-01T00:00:00Z',
        uploadInformation: 'Upload Info 1',
        version: '1.0',
        createdBy: 'User A',
        actionTakenBy: 'User B',
        packageVersionId: 'v1',
        packageDataId: 123
      },
      {
        title: 'Package 2',
        targetType: 'Type 2',
        packageApprovalStatus: 'Pending',
        activationTime: '2024-01-02T00:00:00Z',
        version: '2.0',
        createdBy: 'User C',
        actionTakenBy: 'User D',
        packageVersionId: 'v2',
        packageDataId: 456
      }
    ];

    const expectedOutput = [
      {
        Name: 'Package 1',
        Description: 'Description 1',
        'Target Device': 'Type 1',
        Status: 'Approved',
        'Effective Date': '2024-01-01T00:00:00Z',
        'Upload Information': 'Upload Info 1',
        "Created By": 'User A',
        "Action Taken By": 'User B',
        Id: 'v1',
        data: input[0],
        packageDataId: 123
      },
      {
        Name: 'Package 2',
        Description: 'Type 2',
        'Target Device': 'Type 2',
        Status: 'Pending',
        'Effective Date': '2024-01-02T00:00:00Z',
        'Upload Information': '2.0',
        "Created By": 'User C',
        "Action Taken By": 'User D',
        Id: 'v2',
        data: input[1],
        packageDataId: 456
      }
    ];

    // Call the method
    const result = component.mapPackageDetails(input);

    // Assert the result
    expect(result).toEqual(expectedOutput);
  });
  
  it('should reset content to dataSource1 when searchQuery is empty', () => {
    component.dataSource1 = [
      { Name: 'Item 1', Description: 'Description 1', 'Target Device': 'Device 1' },
      { Name: 'Item 2', Description: 'Description 2', 'Target Device': 'Device 2' }
    ];
    component.searchQuery = '';
    component.applySearch();
    expect(component.content).toEqual(component.dataSource1);
  });

  it('should filter content based on searchQuery', () => {
    component.dataSource1 = [
      { Name: 'Item 1', Description: 'Description 1', 'Target Device': 'Device 1' },
      { Name: 'Item 2', Description: 'Description 2', 'Target Device': 'Device 2' }
    ];
    component.searchQuery = 'item 1';
    component.applySearch();
    expect(component.content.length).toBe(1);
    expect(component.content[0].Name).toBe('Item 1');
  });

  it('should handle case insensitivity in search', () => {
    component.dataSource1 = [
      { Name: 'Item 1', Description: 'Description 1', 'Target Device': 'Device 1' },
      { Name: 'Item 2', Description: 'Description 2', 'Target Device': 'Device 2' }
    ];
    component.searchQuery = 'ITEM 2';
    component.applySearch();
    expect(component.content.length).toBe(1);
    expect(component.content[0].Name).toBe('Item 2');
  });

  it('should update selectedRow when mouseEnter is called', () => {
    const testRow = { id: 1, name: 'Test Row' }; // Adjust the test data as needed
    component.mouseEnter(testRow);
    expect(component.selectedRow).toBe(testRow);
  });

  it('should set selectedRow to null when mouseLeave is called', () => {
    // Set selectedRow to a non-null value first
    component.selectedRow = { id: 1, name: 'Test Row' };
    // Ensure selectedRow is not null before calling mouseLeave
    expect(component.selectedRow).not.toBeNull();
    // Call mouseLeave
    component.mouseLeave(null);
    // Verify selectedRow is set to null
    expect(component.selectedRow).toBeNull();
  });

  it('should call intercom.setPersist and router.navigateByUrl with correct parameters', () => {
    // Arrange
    const testElement = { Id: 123, name: 'Test Package' };
    spyOn(component['router'], 'navigateByUrl');
    // Act
    component.onExternalLinkClicked(testElement);
    // Assert
    expect(intercom.setPersist).toHaveBeenCalledWith('selectedPackage', testElement);
     expect(component['router'].navigateByUrl).toHaveBeenCalledWith(`/screens/software-management/details/${testElement.Id}`);
  });


  it('should update CURR_PAGE when afterPageSelected is called', () => {
    // Arrange
    const testPage = 5;
    // Act
    component.afterPageSelected(testPage);
    // Assert
    expect(component.CURR_PAGE).toBe(testPage);
  });
 

  it('should call afterDateSelected and updatePackageVersionUsingPUT with correct keys and handle success', () => {
    // Arrange
    const event = '2024-08-06';
    const selectedRow = { Id: 1, Description: 'Test Description' };
    component.selectedRow = selectedRow;

    // Cast the spy to jasmine.Spy to access `and.returnValue`
    (packageService.updatePackageVersionUsingPUT as jasmine.Spy).and.returnValue(of({}));

    // Act
    component.afterDateSelected(event);
    expect(packageService.updatePackageVersionUsingPUT).toHaveBeenCalledWith({
      activationTime: event,
      description: selectedRow.Description,
      packageVersionId: selectedRow.Id
    });
    expect(component.show).toBe(0);
  });

  it('should fetch device data correctly for getDevicesWithPkgVersionId', () => {
    // Arrange
    const element = { 
      Name: 'Test Package', 
      data: { packageVersionId: 'pkg123' } 
    };

    // Act
    component.getDevicesWithPkgVersionId(element);

    // Assert
    fixture.whenStable().then(() => {
      expect(component.deviceData).toEqual([
        { id: 1, name: 'Device1' },
        { id: 2, name: 'Device2' }
      ]);
    });
  });

  describe('downloadPackage', () => {
  it('should open a new window with the correct URL on successful download', () => {
    // Arrange
    const mockFile = { data: { packageVersionId: '123' } };
    const mockResponse = { downloadUrl: 'http://example.com/file.zip' };
    mockFileUploadRequestService.downloadPackageUsingGET.and.returnValue(of(mockResponse));
    const linkElement = { setAttribute: jasmine.createSpy('setAttribute') };
    renderer.createElement.and.returnValue(linkElement);
    spyOn(window, 'open'); // Spy on window.open to assert it's called
    // Act
    component.downloadPackage(mockFile);
    // Assert
    expect(window.open).toHaveBeenCalledWith('http://example.com/file.zip', '_blank');
  });

  it('should not open a new window if download fails', () => {
    // Arrange
    const mockFile = { data: { packageVersionId: '123' } };
    mockFileUploadRequestService.downloadPackageUsingGET.and.returnValue(throwError('error'));
    spyOn(window, 'open'); // Spy on window.open to assert it is not called

    // Act
    component.downloadPackage(mockFile);

    // Assert
    expect(renderer.createElement).not.toHaveBeenCalled(); // Ensure createElement is not called on error
    expect(window.open).not.toHaveBeenCalled();
  });
});


it('should filter and transform package data correctly', () => {

  (packageService.getPackageVersionBySearchCriteriaUsingPOST as jasmine.Spy).and.returnValue(of({
    content: [
      {
        title: 'Sample Package',
        description: 'Sample Description',
        targetType: 'Sample Target',
        packageApprovalStatus: 'Approved',
        activationTime: '2024-08-08',
        uploadInformation: 'Sample Upload Info',
        version: '1.0.0',
        createdBy: 'testuser',
        actionTakenBy: 'testuser',
        packageVersionId: '12345',
        packageDataId: '67890',
        updatedOn: '2024-08-08T12:00:00Z'
      }
    ]
  }));
  
  component.loggedUser = { login: 'testuser' }; // Set the logged-in user
  component.selectedCustomerId = 'customerId'; // Set the selected customer ID

  component.onMypkgclicked();

  fixture.detectChanges(); // Trigger change detection to update the view

  expect(packageService.getPackageVersionBySearchCriteriaUsingPOST).toHaveBeenCalledWith(
    { filter_criteria: '{"content_type":"SOFTWARE"}' },
    component.selectedCustomerId,
    null,
    null,
    0,
    1000
  );

  expect(component.content.length).toBe(1);
  expect(component.content[0]).toEqual({
    'Name': 'Sample Package',
    'Description': 'Sample Description',
    'Target Device': 'Sample Target',
    'Status': 'Approved',
    'Effective Date': '2024-08-08',
    'Upload Information': 'Sample Upload Info',
    'Created By': 'testuser',
    'Action Taken By': 'testuser',
    Id: '12345',
    data: {
      title: 'Sample Package',
      description: 'Sample Description',
      targetType: 'Sample Target',
      packageApprovalStatus: 'Approved',
      activationTime: '2024-08-08',
      uploadInformation: 'Sample Upload Info',
      version: '1.0.0',
      createdBy: 'testuser',
      actionTakenBy: 'testuser',
      packageVersionId: '12345',
      packageDataId: '67890',
      updatedOn: '2024-08-08T12:00:00Z'
    },
    packageDataId: '67890'
  });

  expect(component.dataSource1).toEqual(component.content); // Check if dataSource1 is assigned correctly
  expect(component.dataSource).toEqual(PaginationComponent.processPages(component.content, component.PAGES, component.PER_PAGE));
  expect(component.PAGES).toBe(component.dataSource.length);
  expect(component.totalPackage).toBe(component.content.length);
});

it('should show a toaster with the translated message when onAddToCampaignClicked is called', () => {
  const translatedMessage = 'Thank you';  // The expected translated message
  // Set up the spy to return the expected translated message
  (translateService.instant as jasmine.Spy).and.returnValue(of(translatedMessage));

  component.onAddToCampaignClicked();

  expect(intercom.showToaster).toHaveBeenCalled();
});

it('should call updateStatusForMultiplePackageDataUsingPUT with correct parameters and show success dialog on success,onApproveClicked', () => {
  const selectedItems = [{ packageDataId: 1 }, { packageDataId: 2 }];
  const mockDialogRefProcessing = jasmine.createSpyObj('MatDialogRef', ['close']);
  const mockDialogRefSuccess = jasmine.createSpyObj('MatDialogRef', ['close']);

  mockDialog.open.and.callFake((component, config) => {
    if (config.data.title === 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.WAIT_WHILE_PKG_APPROVE') {
      return mockDialogRefProcessing;
    }
    return mockDialogRefSuccess;
  });

  mockPackageDataService.updateStatusForMultiplePackageDataUsingPUT.and.returnValue(of('successResponse'));

  spyOn(component, 'onRadioPackageclick');

  component.onApproveClicked(selectedItems);

  // Check that the service was called with the correct arguments
  expect(mockPackageDataService.updateStatusForMultiplePackageDataUsingPUT).toHaveBeenCalledWith(
    { packageDataIds: [1], packageStatus: 'approved' }, 'body'
  );
  expect(mockPackageDataService.updateStatusForMultiplePackageDataUsingPUT).toHaveBeenCalledWith(
    { packageDataIds: [2], packageStatus: 'approved' }, 'body'
  );

  // Ensure processing dialog is opened and closed
  expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    data: jasmine.objectContaining({
      title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.WAIT_WHILE_PKG_APPROVE'
    })
  }));
  expect(mockDialogRefProcessing.close).toHaveBeenCalled();

  // Ensure success dialog is opened and closed
  expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    data: jasmine.objectContaining({
      title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.SUCCESS'
    })
  }));
  setTimeout(() => {
    expect(mockDialogRefSuccess.close).toHaveBeenCalled();
  }, 3000); // Match the delay in the actual component

  // Check that onRadioPackageclick is called
  expect(component.onRadioPackageclick).toHaveBeenCalled();
});


it('should handle API call failure and show error dialog, onApproveClicked', () => {
  const selectedItems = [{ packageDataId: 1 }];
  const mockDialogRefProcessing = jasmine.createSpyObj('MatDialogRef', ['close']);
  const mockDialogRefError = jasmine.createSpyObj('MatDialogRef', ['close']);

  mockDialog.open.and.callFake((component, config) => {
    if (config.data.title === 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.WAIT_WHILE_PKG_APPROVE') {
      return mockDialogRefProcessing;
    }
    return mockDialogRefError;
  });

  mockPackageDataService.updateStatusForMultiplePackageDataUsingPUT.and.returnValue(throwError('errorResponse'));

  component.onApproveClicked(selectedItems);

  // Check that the service was called with the correct arguments
  expect(mockPackageDataService.updateStatusForMultiplePackageDataUsingPUT).toHaveBeenCalledWith(
    { packageDataIds: [1], packageStatus: 'approved' }, 'body'
  );

  // Ensure processing dialog is opened and closed
  expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    data: jasmine.objectContaining({
      title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.WAIT_WHILE_PKG_APPROVE'
    })
  }));
  expect(mockDialogRefProcessing.close).toHaveBeenCalled();

  // Ensure error dialog is opened and closed
  expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    data: jasmine.objectContaining({
      title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.ERROR'
    })
  }));
  setTimeout(() => {
    expect(mockDialogRefError.close).toHaveBeenCalled();
  }, 2000); // Match the delay in the actual component
});


it('should handle API success and show success dialog, onRejectClicked', () => {
  const selectedItems = [{ packageDataId: 1 }, { packageDataId: 2 }];
  const mockDialogRefProcessing = jasmine.createSpyObj('MatDialogRef', ['close']);
  const mockDialogRefSuccess = jasmine.createSpyObj('MatDialogRef', ['close']);

  mockDialog.open.and.callFake((component, config) => {
    if (config.data.title === 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.WAIT_WHILE_PKG_REJECT') {
      return mockDialogRefProcessing;
    }
    return mockDialogRefSuccess;
  });

  mockPackageDataService.updateStatusForMultiplePackageDataUsingPUT.and.returnValue(of('successResponse'));

  spyOn(component, 'onRadioPackageclick');

  component.onRejectClicked(selectedItems);

  // Check that the service was called with the correct arguments
  expect(mockPackageDataService.updateStatusForMultiplePackageDataUsingPUT).toHaveBeenCalledWith(
    { packageDataIds: [1], packageStatus: 'rejected' }, 'body'
  );
  expect(mockPackageDataService.updateStatusForMultiplePackageDataUsingPUT).toHaveBeenCalledWith(
    { packageDataIds: [2], packageStatus: 'rejected' }, 'body'
  );

  // Check that the processing dialog is opened and closed
  expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    data: jasmine.objectContaining({
      title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.WAIT_WHILE_PKG_REJECT'
    })
  }));
  expect(mockDialogRefProcessing.close).toHaveBeenCalled();

  // Check that the success dialog is opened and closed after a delay
  expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    data: jasmine.objectContaining({
      title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.SUCCESS'
    })
  }));
  setTimeout(() => {
    expect(mockDialogRefSuccess.close).toHaveBeenCalled();
  }, 4000); // Match the delay in the actual component

  // Check that onRadioPackageclick is called
  expect(component.onRadioPackageclick).toHaveBeenCalled();
});

it('should handle API failure and show error dialog. onRejectClicked', () => {
  const selectedItems = [{ packageDataId: 1 }];
  const mockDialogRefProcessing = jasmine.createSpyObj('MatDialogRef', ['close']);
  const mockDialogRefError = jasmine.createSpyObj('MatDialogRef', ['close']);

  mockDialog.open.and.callFake((component, config) => {
    if (config.data.title === 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.WAIT_WHILE_PKG_REJECT') {
      return mockDialogRefProcessing;
    }
    return mockDialogRefError;
  });

  mockPackageDataService.updateStatusForMultiplePackageDataUsingPUT.and.returnValue(throwError('errorResponse'));

  component.onRejectClicked(selectedItems);

  // Check that the service was called with the correct arguments
  expect(mockPackageDataService.updateStatusForMultiplePackageDataUsingPUT).toHaveBeenCalledWith(
    { packageDataIds: [1], packageStatus: 'rejected' }, 'body'
  );

  // Check that the processing dialog is opened and closed
  expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    data: jasmine.objectContaining({
      title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.WAIT_WHILE_PKG_REJECT'
    })
  }));
  expect(mockDialogRefProcessing.close).toHaveBeenCalled();

  // Check that the error dialog is opened and closed after a delay
  expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    data: jasmine.objectContaining({
      title: 'SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.DASHBOARD.ERROR'
    })
  }));
  setTimeout(() => {
    expect(mockDialogRefError.close).toHaveBeenCalled();
  }, 2000); // Match the delay in the actual component
});

});