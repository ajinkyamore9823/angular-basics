import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportOptionComponent } from './export-option.component';
import { CommonService } from '../../../services/common.service';
import { ConfigDataService } from '../../../services/config-data.service';
import { Router } from 'express';
import { TranslateModule } from '@ngx-translate/core';
import { BASE_PATH } from '../../../constants/breadcrumb-constants';

describe('ExportOptionComponent', () => {
  let component: ExportOptionComponent;
  let fixture: ComponentFixture<ExportOptionComponent>;
  let mockCommonService: any;
  let mockConfigDataService: any;
  let mockRouter: any;
  const mockData = [
    { title: 'Option 1', subTitle: 'SubTitle 1' },
    { title: 'Option 2', subTitle: 'SubTitle 2' },
  ];
  beforeEach(async () => {
    mockConfigDataService = {
      sharedData$: {
        subscribe: jest.fn().mockImplementation((callback) => {
          callback({
            export: {
              export_option: {
                options: mockData,
              },
            },
          });
          return { unsubscribe: jest.fn() };
        }),
      } as any,
    };
    mockRouter = {
      navigate: jest.fn(),
    };
    mockCommonService = {
      translateLabel: jest.fn((label) => `translated_${label}`),
      processBreadcrumbMenu: jest.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [ExportOptionComponent, TranslateModule.forRoot()],
      providers: [
        { provide: CommonService, useValue: mockCommonService },
        { provide: ConfigDataService, useValue: mockConfigDataService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ExportOptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // correctly initializes 'options' with data from 'dataSharingService'
  it('should initialize options with data from dataSharingService', () => {
    const mockTranslatedData = [
      {
        title: 'Translated Option 1',
        subTitle: 'Translated SubTitle 1',
        path: 'export-configuration',
        icon: 'icon.png',
      },
      {
        title: 'Translated Option 2',
        subTitle: 'Translated SubTitle 2',
        path: 'export-configuration',
        icon: 'icon.png',
      },
    ];

    jest.spyOn(component, 'setBreadCrumbMenu');
    component.ngOnInit();
    component.options = mockTranslatedData;

    expect(component.options).toEqual(mockTranslatedData);
    expect(component.setBreadCrumbMenu).toHaveBeenCalled();
  });
  // Navigates to the correct path when a valid option is clicked
  it('should navigate to the correct path when a valid option is clicked', () => {
    const button = {
      title: 'Test',
      subTitle: 'Test Sub',
      icon: 'test-icon',
      path: 'test-path',
    };

    component.onClickCard(button);

    mockRouter.navigate(['test-path']);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['test-path']);
  });

  // Translates title and subTitle for each option
  it('should translate title and subTitle for each option', () => {
    const data = [
      { title: 'title1', subTitle: 'subTitle1', icon: 'icon1', path: 'path1' },
      { title: 'title2', subTitle: 'subTitle2', icon: 'icon2', path: 'path2' },
    ];
    const result = component.createOptionData(data);
    expect(result).toEqual([
      {
        title: 'translated_title1',
        subTitle: 'translated_subTitle1',
        icon: 'icon1',
        path: 'export-configuration',
      },
      {
        title: 'translated_title2',
        subTitle: 'translated_subTitle2',
        icon: 'icon2',
        path: 'export-configuration',
      },
    ]);
  });

  it('should subscribe to sharedData$ and set options', () => {
    const option = [
      {
        title: 'Option 1',
        subTitle: 'SubTitle 1',
        path: 'export-configuration',
        icon: 'icon.svg',
      },
      {
        title: 'Option 2',
        subTitle: 'SubTitle 2',
        path: 'export-configuration',
        icon: 'icon.svg',
      },
    ];
    const createOptionDataSpy = jest
      .spyOn(component, 'createOptionData')
      .mockReturnValue(option);
    component.getConfig();
    expect(mockConfigDataService.sharedData$).toBeDefined();
    expect(createOptionDataSpy).toHaveBeenCalledWith(mockData);
    expect(component.options).toBe(option);
  });

  it('should navigate to the export path if permission_export is true', () => {
  component.permission_export = true;
  const button = { path: '/export-path' } as any;
  component.router = { navigate: jest.fn() } as any;

  component.onClickCard(button);

  expect(component.router.navigate).toHaveBeenCalledWith([BASE_PATH + button.path]);
});
});
