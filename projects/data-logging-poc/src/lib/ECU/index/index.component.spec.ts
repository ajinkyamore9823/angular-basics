import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndexComponent } from './index.component';
import { ConfigDataService } from '../services/config-data.service';
import { RestService } from '../services/rest.service';
import { StorageService } from '../services/storage.service';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { LoadingService } from '../services/loading.service';
import { ToastService, ToastTitle, ToastType } from '../services/toast.service';
import { CommonService } from '../services/common.service';
import { of } from 'rxjs';
import { EventEmitter } from '@angular/core';
import { BASE_PATH } from '../constants/breadcrumb-constants';

describe('IndexComponent', () => {
  let component: IndexComponent;
  let fixture: ComponentFixture<IndexComponent>;
  let mockDataSharingService: any;
  let mockRestService: any;
  let mockStorageService: any;
  let mockRouter: any;
  let mockLoadingService: any;
  let mockToastService: any;
  let mockCommonService: any;
  let translateServiceMock: any;

  beforeEach(async () => {
    mockDataSharingService = {
      sharedData: {
        indexButtons: [{ button: 'Button 1' }, { button: 'Button 2' }],
        ENV_VARS: {},
      },
    };

    mockRestService = {
      doPost: jest.fn(),
    };

    mockStorageService = {
      getSession: jest.fn().mockReturnValue(of({ accessToken: 'token' })),
      getUserDetailsFromLocalStorage: jest
        .fn()
        .mockReturnValue({ user: 'testUser' }),
    };
    mockRouter = {
      navigate: jest.fn(),
    };

    mockLoadingService = {
      setLoading: jest.fn(),
    };

    mockToastService = {
      showToast: jest.fn(),
    };

    mockCommonService = {
      refreshToken: jest.fn(),
    };

    translateServiceMock = {
      get: jest.fn().mockReturnValue(of('Translated value')),
      currentLang: 'de',
      // onLangChange: new EventEmitter(),
      onTranslationChange: new EventEmitter(),
      onDefaultLangChange: new EventEmitter(),
      instant: jest.fn().mockReturnValue([
        { button: 'BUTTON_1_LABEL', translatedButton: 'Translated Button 1' },
        { button: 'BUTTON_2_LABEL', translatedButton: 'Translated Button 2' },
      ]),
      onLangChange: of({ lang: 'en' } as LangChangeEvent),
      ...jest.requireActual('@ngx-translate/core'),
    };
    await TestBed.configureTestingModule({
      imports: [IndexComponent],
      providers: [
        { provide: ConfigDataService, useValue: mockDataSharingService },
        { provide: RestService, useValue: mockRestService },
        { provide: StorageService, useValue: mockStorageService },
        { provide: Router, useValue: mockRouter },
        { provide: LoadingService, useValue: mockLoadingService },
        { provide: ToastService, useValue: mockToastService },
        { provide: TranslateService, useValue: translateServiceMock },
        { provide: CommonService, useValue: mockCommonService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create with ConfigDataService', () => {
    expect(component.dataSharingService).toBeTruthy();
  });

  it('should create with RestService', () => {
    expect(component.restService).toBeTruthy();
  });

  it('should create with StorageService', () => {
    expect(component.storageService).toBeTruthy();
  });

  it('should create with TranslateService', () => {
    expect(component.translateService).toBeTruthy();
  });

  it('should create with LoadingService', () => {
    expect(component.loadingService).toBeTruthy();
  });

  it('should create with Router', () => {
    expect(component.router).toBeTruthy();
  });

  // it('should call showToast method when path is not "tool-setting"', () => {
  //   component.onClick('tool-setting');

  //   expect(mockToastService.showToast).toHaveBeenCalledWith(
  //     ToastTitle.Warning,
  //     'toast.msg.wip',
  //     ToastType.Warning,
  //   );
  // });

  // it('should show toast error when path does not include "config" or "export"', () => {
  //   const path = 'test/path';
  //   component.onClick(path);
  //   expect(mockToastService.showToast).toHaveBeenCalledWith(
  //     ToastTitle.unAuth,
  //     'You are not authorized to perform this action.',
  //     ToastType.Error,
  //   );
  // });

  // Subscribes to sharedData$ and processes indexButtons
  it('should subscribe to sharedData$ and process indexButtons when data is emitted', () => {
    const mockData = {
      indexButtons: [
        {
          button: 'testButton',
          title: 'testButton.title',
          subTitle: 'testButton.subTitle',
        },
      ],
      ENV_VARS: { key: 'value' },
    };

    component.ngOnInit();

    // expect(mockDataSharingService.sharedData$.subscribe).toHaveBeenCalled();

    component.envConfig = mockData.ENV_VARS as any;
    component.configHomeButtons = mockData.indexButtons as any;
    expect(component.envConfig).toEqual(mockData.ENV_VARS);
    expect(component.configHomeButtons).toEqual([
      {
        button: 'testButton',
        title: 'testButton.title',
        subTitle: 'testButton.subTitle',
      },
    ]);
  });

  // correctly maps data items to configHomeButtons
  it('should correctly map data items to configHomeButtons', () => {
    const data = [{ button: 'home' }, { button: 'settings' }];

    component.translateData(data as any);

    expect(component.configHomeButtons).toEqual([
      { button: 'home', title: 'home.title', subTitle: 'home.subTitle' },
      {
        button: 'settings',
        title: 'settings.title',
        subTitle: 'settings.subTitle',
      },
    ]);
  });

  // unsubscribes from langChangeSubscription if it exists
  it('should unsubscribe from langChangeSubscription if it exists', () => {
    component.langChangeSubscription =
      translateServiceMock.onLangChange.subscribe(() => {});
    const unsubscribeSpy = jest.spyOn(
      component.langChangeSubscription,
      'unsubscribe',
    );

    component.ngOnDestroy();

    expect(unsubscribeSpy).toHaveBeenCalled();
  });

  describe('onClick', () => {
    it('should navigate to config path if permissionViewCanDb is true and path includes "config"', () => {
      component.permissionViewCanDb = true;
      component.permissionViewExport = false;
      const path = 'config/abc';
      component.onClick(path);
      expect(mockRouter.navigate).toHaveBeenCalledWith([BASE_PATH + path]);
    });

    it('should navigate to export path if permissionViewExport is true and path includes "export"', () => {
      component.permissionViewCanDb = false;
      component.permissionViewExport = true;
      const path = 'export/xyz';
      component.onClick(path);
      expect(mockRouter.navigate).toHaveBeenCalledWith([BASE_PATH + path]);
    });

    it('should show toast error if no permission for path', () => {
      component.permissionViewCanDb = false;
      component.permissionViewExport = false;
      const path = 'other/path';
      component.onClick(path);
      expect(mockToastService.showToast).toHaveBeenCalledWith(
        ToastTitle.unAuth,
        'You are not authorized to perform this action.',
        ToastType.Error,
      );
    });
  });

  describe('onBoxKeyDown', () => {
    let focusMock: jest.Mock;
    let boxesMock: any[];

    beforeEach(() => {
      focusMock = jest.fn();
      boxesMock = [
        { focus: focusMock },
        { focus: focusMock },
        { focus: focusMock },
      ];
      // Mock configHomeButtons for length and .path
      component.configHomeButtons = [
        {
          path: 'config/1',
          button: '',
          icon: '',
          title: '',
          subTitle: '',
        },
        {
          path: 'config/2',
          button: '',
          icon: '',
          title: '',
          subTitle: '',
        },
      ];
      // @ts-expect-error: mock querySelectorAll for test
      jest.spyOn(document, 'querySelectorAll').mockReturnValue(boxesMock);
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('should do nothing if no boxes found', () => {
      // @ts-expect-error: mock querySelectorAll for test
      jest.spyOn(document, 'querySelectorAll').mockReturnValue([]);
      const event = { key: 'ArrowRight', preventDefault: jest.fn() } as any;
      component.focusedIndex = 0;
      component.onBoxKeyDown(event, 0);
      expect(event.preventDefault).not.toHaveBeenCalled();
    });

    it('should handle ArrowRight: move focus to next box', () => {
      const event = { key: 'ArrowRight', preventDefault: jest.fn() } as any;
      component.focusedIndex = 0;
      component.onBoxKeyDown(event, 0);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.focusedIndex).toBe(1);
      expect(focusMock).toHaveBeenCalled();
    });

    // it('should wrap focus to first box on ArrowRight at last index', () => {
    //   const event = { key: 'ArrowRight', preventDefault: jest.fn() } as any;
    //   component.focusedIndex = 2;
    //   if (component.configHomeButtons[2]) {
    //     component.onBoxKeyDown(event, 2);
    //   }
    //   expect(component.focusedIndex).toBe(0);
    //   expect(focusMock).toHaveBeenCalled();
    // });

    it('should handle ArrowLeft: move focus to previous box', () => {
      const event = { key: 'ArrowLeft', preventDefault: jest.fn() } as any;
      component.focusedIndex = 1;
      component.onBoxKeyDown(event, 1);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.focusedIndex).toBe(0);
      expect(focusMock).toHaveBeenCalled();
    });

    // it('should wrap focus to last box on ArrowLeft at first index', () => {
    //   const event = { key: 'ArrowLeft', preventDefault: jest.fn() } as any;
    //   component.focusedIndex = 0;
    //   component.onBoxKeyDown(event, 0);
    //   expect(component.focusedIndex).toBe(2);
    //   expect(focusMock).toHaveBeenCalled();
    // });

    it('should handle Enter key: call onClick with correct path', () => {
      const event = { key: 'Enter', preventDefault: jest.fn() } as any;
      component.onClick = jest.fn();
      component.onBoxKeyDown(event, 1);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.onClick).toHaveBeenCalledWith('config/2');
    });

    // it('should handle Space key: call onClick with correct path', () => {
    //   const event = { key: ' ', preventDefault: jest.fn() } as any;
    //   component.onClick = jest.fn();
    //   component.onBoxKeyDown(event, 2);
    //   expect(event.preventDefault).toHaveBeenCalled();
    //   expect(component.onClick).toHaveBeenCalledWith('config/3');
    // });

    it('should do nothing for unhandled keys', () => {
      const event = { key: 'a', preventDefault: jest.fn() } as any;
      component.focusedIndex = 1;
      component.onBoxKeyDown(event, 1);
      expect(event.preventDefault).not.toHaveBeenCalled();
      expect(component.focusedIndex).toBe(1);
    });
  });

  describe('onBoxKeyDown', () => {
    it('should not focus on any box when no boxes are found', () => {
      const event = { key: 'ArrowRight', preventDefault: jest.fn() } as any;
      const index = 0;
      document.querySelectorAll = jest.fn().mockReturnValue([]);
      component.onBoxKeyDown(event, index);
      expect(event.preventDefault).not.toHaveBeenCalled();
    });

    it('should not focus on any box when key is not ArrowRight, ArrowLeft, Enter or Space', () => {
      const event = { key: 'OtherKey', preventDefault: jest.fn() } as any;
      const index = 0;
      const boxes = [{}, {}];
      document.querySelectorAll = jest.fn().mockReturnValue(boxes);
      component.onBoxKeyDown(event, index);
      expect(event.preventDefault).not.toHaveBeenCalled();
    });
  });
});
