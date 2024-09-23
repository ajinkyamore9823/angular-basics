import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { CommandResourceService, StatusResponseDTO } from 'api-lib';
import { DeviceMonCmdHistComponent } from './device-mon-cmd-hist.component';
import { MatTableDataSource } from '@angular/material/table';
import { of, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpResponse } from '@angular/common/http';

describe('DeviceMonCmdHistComponent', () => {
  let component: DeviceMonCmdHistComponent;
  let fixture: ComponentFixture<DeviceMonCmdHistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceMonCmdHistComponent],
      imports: [
        TranslateModule.forRoot()

      ],
      providers: [TranslateService,
        { provide: ErrorHandlingService, useFactory: () => ({}) },
        { provide: IntercomService, useFactory: () => ({ getPersist: string => ({}) }) },
        {
          provide: CommandResourceService,
          useFactory: () => ({
            getByDeviceIDUsingGET: deviceId => ({ subscribe: f => f({}) })
          })
        }
      ]
    }).compileComponents(); // Important for async setup
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceMonCmdHistComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `commandName`,
      `commandData`,
      `timeStamp`
    ]);
  });

  it('should log the provided page value', () => {
    const spyConsoleLog = spyOn(console, 'log');
    const testPage = 'TestPage';
    component.afterPageSelected(testPage);
    expect(spyConsoleLog).toHaveBeenCalledWith(testPage);
  });








  // it('should initialize selectedDevice and fetch sorted data', () => {
  //   const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['getPersist']);
  //   const commandResourceServiceSpy = jasmine.createSpyObj('CommandResourceService', ['getByDeviceIDUsingGET']) 
  //   // Set up spies with test values
  //   intercomServiceSpy.getPersist.and.returnValue({ deviceId: '123' });
  //   commandResourceServiceSpy.getByDeviceIDUsingGET.and.returnValue(of([
  //     { statusOn: '2024-09-12T12:00:00Z' },
  //     { statusOn: '2024-09-13T12:00:00Z' }
  //   ]));

  //   // Initialize data source
  //   component.dataSource = new MatTableDataSource();

  //   // Call ngOnInit
  //   component.ngOnInit();

  //   // Check if getPersist was called with the correct argument
  //   expect(intercomServiceSpy.getPersist).toHaveBeenCalledWith('selectedDevice');

  //   // Check if getByDeviceIDUsingGET was called with the correct device ID
  //   expect(commandResourceServiceSpy.getByDeviceIDUsingGET).toHaveBeenCalledWith('123');

  //   // Check if the data is sorted and assigned to dataSource
  //   expect(component.dataSource.data).toEqual([
  //     { statusOn: '2024-09-13T12:00:00Z' },
  //     { statusOn: '2024-09-12T12:00:00Z' }
  //   ]);
  // });
  // it('Test for success of api', () => {

  //   const spyCommandResourceService=TestBed.inject(CommandResourceService);
  //   const mockresponse:any={
  //     content:[{COMMANDNAME:'abcd',COMMANDDATA:123}],
  //     totalPages:1
  //   }
    
    
  //   const spyapi= spyOn(spyCommandResourceService,'getByDeviceIDUsingGET').and.returnValue(of(mockresponse))
  //   fixture.detectChanges()
  //   component.ngOnInit()
  //   expect(component.dataSource.data).toBe(mockresponse.content)
  //   // expect(component.PAGES).toBe(1)
        
  // });

  it('Test for Failure of api', () => {


    const mockresponse:any=[
     
    ]
    const spyCommandResourceService=TestBed.inject(CommandResourceService);
    
    const spyapi= spyOn(spyCommandResourceService,'getByDeviceIDUsingGET').and.returnValue(throwError('API error'))
    fixture.detectChanges()
    component.ngOnInit()
    expect(component.dataSource.data).toEqual(mockresponse)
        
  });









});