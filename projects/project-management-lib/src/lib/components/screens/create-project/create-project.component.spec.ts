import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { CreateProjectComponent } from './create-project.component';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { BinaryFileUploadRespDTO, ProjectDataResourceService, TokenRespDTO } from 'api-lib';
import { HttpClient, HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, of } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DomSanitizer } from '@angular/platform-browser';

describe('CreateProjectComponent', () => {
  let component: CreateProjectComponent;
  let fixture: ComponentFixture<CreateProjectComponent>;
  let router: Router;
  let projectDataResourceService: ProjectDataResourceService;
  let projectDataResourceServiceSpy: jasmine.SpyObj<ProjectDataResourceService>
  let httpClient: HttpClient;
  let matDialog: MatDialog;
  let sanitizer: DomSanitizer;
  let intercom: IntercomService;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule.withRoutes([]),
        MatDialogModule,
        HttpClientTestingModule,
        ReactiveFormsModule,
        BrowserAnimationsModule
      ],
      declarations: [CreateProjectComponent],
      providers: [ProjectDataResourceService]
    }).compileComponents();

    fixture = TestBed.createComponent(CreateProjectComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    projectDataResourceService = TestBed.inject(ProjectDataResourceService);
    httpClient = TestBed.inject(HttpClient);
    sanitizer = TestBed.inject(DomSanitizer);
    matDialog = TestBed.inject(MatDialog);
    intercom = TestBed.inject(IntercomService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateProjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it(`should return true when the current route ends with 'edit-project'`, async () => {
    await router.navigate(['edit-project']);
    fixture.detectChanges();
    console.log(router.config);
    expect(component.checkEditPageOpen()).toBeTruthy();
  });

  it(`should return false when the current route does not end with 'edit-project'`, async () => {
    await router.navigate(['create-project']); // Navigating to a different route
    fixture.detectChanges();
    expect(component.checkEditPageOpen()).toBeFalsy();
  });

  it('should load binary file for project', async () => {
    const project = { id: 1, binaryFile: [{ fileUrl: 'https://example.com/file', binaryFileName: 'example.txt' }] };
    const mockToken = 'mock-token';
    const mockBlob = new Blob([''], { type: 'application/octet-stream' });

    // Create a mock HttpResponse<TokenRespDTO> object
    const mockHttpResponse: any = ({
      token: 'mock-token',
      url: 'https://example.com/file',
    });

    // Spy on the get method of httpClient
    spyOn(httpClient, 'get').and.returnValue(of(mockBlob));

    // Mock the getSASTokenUsingGET method to return the mockHttpResponse
    spyOn(projectDataResourceService, 'getSASTokenUsingGET').and.returnValue(of(mockHttpResponse));

    // Wait for the observable to complete before calling loadBinaryFile
    await fixture.whenStable();

    component.loadBinaryFile(project);

    expect(projectDataResourceService.getSASTokenUsingGET).toHaveBeenCalledWith(1, 'BINARY_FILE');
    expect(httpClient.get).toHaveBeenCalledWith(
      `https://example.com/file?mock-token`,
      { responseType: 'blob' }
    );
  });


  it('should load screenshots for project', async () => {
    const project = {
      screenshotDetails: [
        { id: 1, screenshotUrl: 'https://example.com/screenshot1.png' },
        { id: 2, screenshotUrl: 'https://example.com/screenshot2.png' }
      ]
    };

    const mockBlob1 = new Blob([''], { type: 'image/png' });

    const mockHttpResponse: any = ({
      token: 'mock-token',
      url: 'https://example.com/file',
    });

    spyOn(projectDataResourceService, 'getSASTokenUsingGET').and.returnValues(
      of(mockHttpResponse) // Token for screenshot 2
    );
    spyOn(component.httpClient, 'get').and.returnValues(
      of(mockBlob1)  // Blob for screenshot 2
    );

    await fixture.whenStable();

    component.loadScreenshots(project);

    expect(projectDataResourceService.getSASTokenUsingGET).toHaveBeenCalledTimes(1);
    expect(projectDataResourceService.getSASTokenUsingGET).toHaveBeenCalledWith(2, 'SCREENSHOT_FILE');
    expect(component.httpClient.get).toHaveBeenCalledTimes(1);
    expect(component.httpClient.get).toHaveBeenCalledWith('https://example.com/screenshot2.png?mock-token', { responseType: 'blob' });
    expect(component.screenshots.length).toBe(3);
    expect(component.screenshotUrls.length).toBe(3);
  });

  it('should load hero image for project', async () => {
    const project = {
      screenshotDetails: [
        { id: 1, screenshotUrl: 'https://example.com/hero-image.png' }
      ]
    };

    const mockBlob = new Blob([''], { type: 'image/png' });
    const mockHttpResponse: any = ({
      token: 'mock-token',
      url: 'https://example.com/hero-image.png',
    });

    spyOn(projectDataResourceService, 'getSASTokenUsingGET').and.returnValue(of(mockHttpResponse));
    spyOn(httpClient, 'get').and.returnValue(of(mockBlob));
    spyOn(sanitizer, 'bypassSecurityTrustUrl').and.callThrough();

    await fixture.whenStable();

    component.loadHeroImage(project);

    expect(projectDataResourceService.getSASTokenUsingGET).toHaveBeenCalledWith(1, 'HERO_IMAGE_FILE');
    expect(httpClient.get).toHaveBeenCalledWith('https://example.com/hero-image.png?mock-token', { responseType: 'blob' });
    expect(component.heroImage).toEqual(jasmine.any(File));
    expect(component.heroImageUrl).toBeDefined();
  });

  it('should upload hero image file', async () => {
    // Mock data
    const projectName = 'example-project';
    const version = '1.0';
    const fileName = 'hero-image.png';
    const fileStorageUrl = 'https://example.blob.core.windows.net';
    const uploadSecurityData = 'mock-upload-security-data';
    const mockBlob = new Blob([''], { type: 'image/png' });
    const mockHttpResponse: any = ({
      token: 'mock-token',
      url: 'https://example.com/hero-image.png',
    });
    const uploadReq: any = {
      blobPath: `${projectName}-${version}/`,
      fileType: 'HERO_IMG_FILE',
      filename: fileName,
      signingAgent: 'CLIENT_SIGNED'
    };
    spyOn(projectDataResourceService, 'createFlUpldReqUsingGET').and.returnValue(of(mockHttpResponse));
    spyOn(httpClient, 'put').and.returnValue(of(mockBlob));

    // Call the method
    await component.uplaodHeroImageFile();

    // Assertions
    expect(projectDataResourceService.createFlUpldReqUsingGET).toHaveBeenCalledWith(
      uploadReq.blobPath,
      uploadReq.filename,
      uploadReq.fileType
    );
    expect(httpClient.put).toHaveBeenCalledWith('https://example.blob.core.windows.net?mock-upload-security-data', jasmine.any(Blob), { responseType: 'blob' });
  });



  it('should upload screenshots', async () => {
    // Mock data
    const projectName = 'example-project';
    const version = '1.0';
    const mockBlob = new Blob([''], { type: 'image/png' });
    const mockHttpResponse: any = ({
      fileStorageUrl: 'https://example.blob.core.windows.net',
      uploadSecurityData: 'mock-upload-security-data'
    });

    // Mock an array of screenshots
    const screenshots = [
      new File([''], 'screenshot1.png')
    ];

    spyOn(projectDataResourceService, 'createFlUpldReqUsingGET').and.returnValue(of(mockHttpResponse));
    spyOn(httpClient, 'put').and.returnValue(of({}));

    // Call the method
    component.screenshots = screenshots;
    await component.uploadScreenshots();

    // Assertions
    screenshots.forEach((screenshot, index) => {
      const expectedUploadReq = {
        blobPath: `${projectName}-${version}/`,
        fileType: 'SCREENSHOT_FILE',
        filename: screenshot.name,
        signingAgent: 'CLIENT_SIGNED'
      };
      expect(projectDataResourceService.createFlUpldReqUsingGET).toHaveBeenCalledWith(
        'undefined-undefined/',
        expectedUploadReq.filename,
        expectedUploadReq.fileType
      );

      const expectedUrl = `${mockHttpResponse.fileStorageUrl}?${mockHttpResponse.uploadSecurityData}`;
      expect(httpClient.put).toHaveBeenCalledWith(
        expectedUrl,
        screenshot,
        jasmine.objectContaining({
          headers: {
            'x-ms-blob-type': 'BlockBlob',
            'x-ms-version': '2021-02-12',
            'Access-Control-Allow-Origin': '*'
          }
        })
      );
    });
  });



  it('should upload binary file', async () => {
    // Mock data
    const projectName = 'example-project';
    const version = '1.0';
    const fileName = 'binary-file.dat';
    const fileStorageUrl = 'https://example.blob.core.windows.net';
    const uploadSecurityData = 'mock-upload-security-data';
    const mockHttpResponse: any = ({
      token: 'mock-token',
      url: 'https://example.com/binary-file.dat',
    });
    const uploadReq: any = {
        blobPath: `${projectName}-${version}/`,
        fileType: 'BINARY_FILE',
        filename: fileName,
        signingAgent: 'CLIENT_SIGNED'
    };
    spyOn(projectDataResourceService, 'createFlUpldReqUsingGET').and.returnValue(of(mockHttpResponse));
    spyOn(httpClient, 'put').and.returnValue(of(null));

    // Call the method
    await component.uploadBinaryFile();

    // Assertions

    expect(projectDataResourceService.createFlUpldReqUsingGET).toHaveBeenCalledWith(
      `${projectName}-${version}/`,
      fileName,
      'BINARY_FILE'
    );

    const expectedUrl = `${mockHttpResponse.url}?${uploadSecurityData}`;
    console.log('expectedUrl:', expectedUrl);
    expect(httpClient.put).toHaveBeenCalledWith(
      expectedUrl,
      component.file,
      jasmine.objectContaining({
        headers: {
          'x-ms-blob-type': 'BlockBlob',
          'x-ms-version': '2021-02-12',
          'Access-Control-Allow-Origin': '*'
        }
      })
    );
});


it('should create new project successfully', () => {
  // Mock form values
  component.firstFormGroup = new FormBuilder().group({
    applicationName: 'Test App',
    supportEmail: 'test@example.com',
    description: 'Test Description',
    locals: 'en_US'
  });

  // Mock data
  const binaryFileDetails = 'mock-binary-file-details';
  component.storeHeroImageUrl = 'mock-hero-image-url';

  // Mock API response
  const mockApiResponse: any = { /* your mock response object */ };
  projectDataResourceServiceSpy.createProjectDataUsingPOST.and.returnValue(of(mockApiResponse));

  // Call the method
  component.createNewProject(binaryFileDetails);

  // Check if the service method is called
  expect(projectDataResourceService.createProjectDataUsingPOST).toHaveBeenCalledWith({
    name: 'Test App',
    email: 'test@example.com',
    description: 'Test Description',
    locals: 'en_US',
    termsConditionsFlag: 'declined',
    heroImgUrl: 'mock-hero-image-url',
    binaryFileName: 'mock-binary-file-details',
    status: 'ACTIVE',
    screenshotDetails: 'mock-screenshot-metadata'
  });

});

it('should handle project creation failure', () => {
  // Mock form values
  component.firstFormGroup = new FormBuilder().group({
    applicationName: 'Test App',
    supportEmail: 'test@example.com',
    description: 'Test Description',
    locals: 'en_US'
  });

  // Mock data
  const binaryFileDetails = 'mock-binary-file-details';
  component.storeHeroImageUrl = 'mock-hero-image-url';

  // Mock API error response

  // Call the method
  component.createNewProject(binaryFileDetails);

  });
});
