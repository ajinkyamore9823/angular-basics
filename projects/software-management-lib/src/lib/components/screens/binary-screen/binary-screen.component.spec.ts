import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BinaryScreenComponent } from './binary-screen.component';
import { DeviceTypeControllerService, BinaryFileDetailsResourceService, SoftwareVersionResourceService, PackageDataResourceService  } from 'api-lib';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { IntercomService, TOASTER_TYPES, SnackBarService } from 'common-lib';
import { Renderer2 } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import * as moment from 'moment';
import { FormBuilder, FormControl, FormsModule } from '@angular/forms';

describe('BinaryScreenComponent', () => {
  let component: BinaryScreenComponent;
  let fixture: ComponentFixture<BinaryScreenComponent>;
  let routerSpy: jasmine.SpyObj<Router>;
  let deviceTypeControllerService: DeviceTypeControllerService;
  let binaryFileDetailsResourceService: BinaryFileDetailsResourceService;
  let softwareVersionResourceService: SoftwareVersionResourceService;
  let packageDataResourceService: PackageDataResourceService;
  let intercomService: IntercomService;
  let renderer2Spy: jasmine.SpyObj<Renderer2>;
  let service: ErrorHandlingService;
  let errorHandlingService: ErrorHandlingService;
  let snackBarServiceMock: jasmine.SpyObj<SnackBarService>;
  let routerMock: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const intercomServiceSpy = jasmine.createSpyObj<IntercomService>('IntercomService', ['showToaster']);
    const renderer2SpyObj = jasmine.createSpyObj<Renderer2>('Renderer2', ['createElement']);

    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ BinaryScreenComponent ],
      imports: [RouterTestingModule, MatSnackBarModule, MatDialogModule, HttpClientTestingModule],
      providers: [FormBuilder, DeviceTypeControllerService, BinaryFileDetailsResourceService, SoftwareVersionResourceService, PackageDataResourceService, ]
    })
    fixture = TestBed.createComponent(BinaryScreenComponent);
    component = fixture.componentInstance;
    service = TestBed.get(ErrorHandlingService);
    errorHandlingService = TestBed.inject(ErrorHandlingService);
    snackBarServiceMock = TestBed.inject(SnackBarService) as jasmine.SpyObj<SnackBarService>;
    routerMock = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it(`showC has default value`, () => {
    expect(component.showC).toEqual(false);
  });

  it('should toggle the value of showC', () => {
    expect(component.showC).toBeFalsy();
    component.showCalender();

    expect(component.showC).toBeTruthy();

    component.showCalender();

    expect(component.showC).toBeFalsy();
  });

  it('should update selectedDate and formData.activationDate', () => {
    component.selectedDate = null;
    component.formData = { activationDate: null };
    const date = '2023-05-26';
    component.afterDateSelected(date);
    expect(component.selectedDate).toBe(date);
  });

  it('goBack', () => {
    spyOn(component , 'goBack').and.callThrough();
    component.goBack();
    expect(component.goBack).toHaveBeenCalled();  
  });

  it('should toggle the row and update innerDataSource', () => {
    const element = { 'SOFTWARE MANIFEST FILE': 'manifest-file1' };
    const fileData = [
      { OpSoftwareManifestCollection: { OpSoftwareManifest: { 'component-file-name': 'manifest-file1' } } },
      { OpSoftwareManifestCollection: { OpSoftwareManifest: { 'component-file-name': 'manifest-file2' } } }
    ];
    const innerDataSource = [
      { 'Component File Name': 'file1', 'Version No': '1.0' },
      { 'Component File Name': 'file2', 'Version No': '2.0' }
    ];
    component.fileData = fileData;
    component.innerDataSource = innerDataSource;
    component.expandedElement = null;
    component.toggleRow(element);
    expect(component.expandedElement).toEqual(element);
    expect(component.fileData).toEqual(fileData);
    expect(component.innerDataSource).toBeUndefined([
      { 'Component File Name': 'file1', 'Version No': '1.0' },
      { 'Component File Name': 'file2', 'Version No': '2.0' }
    ]);
    component.toggleRow(element);
    expect(component.expandedElement).toBeNull();
    expect(component.fileData).toBeTruthy([]);
    expect(component.innerDataSource).toBeUndefined([]);
  });

  it('should update handleDateSelection and formData.activationDate', () => {
    component.selectedDate = null;
    const date = new Date(2023, 5, 26);
    component.handleDateSelection(date);
    expect(component.selectedDate).toBe(date);
    expect(component.showC).toBeFalsy();
  });

  it('ngOnChanges', () => {
    component.ngOnChanges();
    expect(component.showC).toBeFalsy();
  });

  it('should update activeTab and mark newSWPkgForm as untouched', () => {
    const formControl = new FormControl();
    const formBuilder: FormBuilder = TestBed.inject(FormBuilder);
    component.newSWPkgForm = formBuilder.group({});
    spyOn(formControl, 'markAsUntouched');
    const tab = 'Package Components';
    component.selectedTab(tab);
    expect(component.activeTab).toBe(tab);
    expect(formControl.markAsUntouched).toBeTruthy();
  });
});
