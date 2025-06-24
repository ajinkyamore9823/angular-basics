import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToolSettingComponent } from './tool-setting.component';
import { ConfigDataService } from '../../services/config-data.service';
import { RestService } from '../../services/rest.service';
import { TranslateService } from '@ngx-translate/core';

describe('ToolSettingComponent', () => {
  let component: ToolSettingComponent;
  let fixture: ComponentFixture<ToolSettingComponent>;
  let mockDataSharingService: any;
  let mockRestService: any;
  let translateServiceMock: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToolSettingComponent],
      providers: [
        { provide: ConfigDataService, useValue: mockDataSharingService },
        { provide: RestService, useValue: mockRestService },
        { provide: TranslateService, useValue: translateServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ToolSettingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
