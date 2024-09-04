import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { CommandResourceService } from 'api-lib';
import { DeviceMonCmdHistComponent } from './device-mon-cmd-hist.component';

describe('DeviceMonCmdHistComponent', () => {
  let component: DeviceMonCmdHistComponent;
  let fixture: ComponentFixture<DeviceMonCmdHistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceMonCmdHistComponent],
      providers: [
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
});
