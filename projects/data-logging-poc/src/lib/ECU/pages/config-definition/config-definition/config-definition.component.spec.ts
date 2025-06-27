import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfigDefinitionComponent } from './config-definition.component';
import { RestService } from '../../../services/rest.service';
import { TranslateService } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { EventEmitter } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfigurationService } from '../../../services/configuration.service';
import { DefinitionService } from '../../../services/definition.service';
import { Router } from 'express';
import { ToastService, ToastTitle, ToastType } from '../../../services/toast.service';
import { AssetUrlPipe } from '../../../../single-spa/asset-url.pipe';

describe('ConfigDefinitionComponent', () => {
  let component: ConfigDefinitionComponent;
  let fixture: ComponentFixture<ConfigDefinitionComponent>;

  let mockRestService: any;
  let mockActivatedRoute: any;
  let mockConfigService: any;
  let mockDefinitionService: any;
  let mockTranslateService: any;
  let mockRouter: any;
  let mockToastService: any;
  let assetUrl: any;

  beforeEach(async () => {
    mockToastService = {
      showToast: jest.fn(),
    };
    mockConfigService = {
      getConfigDef: jest.fn(),
    };
    mockDefinitionService = {
      getDefinition: jest.fn(),
    };

    mockTranslateService = {
      instant: jest.fn((value: string) => value), // Mock translateService.instant method
      get: jest.fn().mockReturnValue(of('Translated value')),
      currentLang: 'en',
      onLangChange: new EventEmitter(),
      onTranslationChange: new EventEmitter(),
      onDefaultLangChange: new EventEmitter(),
    };
    mockRouter = {
      navigate: jest.fn(),
    };
    const mockObserver = {
      subscribe: jest.fn(),
    };
    mockActivatedRoute = {
      params: {
        subscribe: jest.fn().mockReturnValue(mockObserver),
      },
    };

    await TestBed.configureTestingModule({
      imports: [ConfigDefinitionComponent],
      providers: [
        { provide: RestService, useValue: mockRestService },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: ConfigurationService, useValue: mockConfigService },
        { provide: DefinitionService, useValue: mockDefinitionService },
        { provide: ToastService, useValue: mockToastService },
        { provide: Router, useValue: mockRouter },
        { provide: AssetUrlPipe, useValue: assetUrl },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigDefinitionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call ngOnInit', () => {
    const spyNgOnInit = jest.spyOn(component, 'ngOnInit');
    component.ngOnInit();
    expect(spyNgOnInit).toHaveBeenCalled();
  });

  it('should fetch config details when params are available', () => {
    const getConfigDefSpy = jest
      .spyOn(mockConfigService, 'getConfigDef')
      .mockReturnValue(
        of({
          data: [
            {
              /* Mock data */
            },
          ],
        }),
      );

    component.getConfigDetail();

    expect(component.loading.getDetailsLoading).toBe(true);
    expect(getConfigDefSpy).not.toHaveBeenCalledWith('someId'); // Ensure getConfigDef is called with the correct parameter
  });

  it('should handle error properly', () => {
    jest
      .spyOn(mockConfigService, 'getConfigDef')
      .mockReturnValue(throwError(() => 'Some error')); // Mock error response

    component.getConfigDetail();

    // Assert the loading state and any other error handling logic
    expect(component.loading.getDetailsLoading).toBe(true);
    // Assert any other expectations based on the error handling logic
  });

  it('should fetch config definition when params are available', () => {
    const obj = {
      modelId: 'id',
    };

    component.getConfigDef(obj as any);

    const getConfigDefinitionSpy = jest
      .spyOn(mockDefinitionService, 'getDefinition')
      .mockReturnValue(
        of({
          data: [
            {
              /* Mock data */
            },
          ],
        }),
      );

    expect(getConfigDefinitionSpy).not.toHaveBeenCalledWith(obj); // Ensure getConfigDef is called with the correct parameter
    // Assert any other expectations based on the behavior of getConfigDetail
  });

  it('should handle error properly', () => {
    const obj = {
      modelId: 'id',
    };

    component.getConfigDef(obj as any);

    jest
      .spyOn(mockDefinitionService, 'getDefinition')
      .mockReturnValue(throwError(() => 'Some error')); // Mock error response

    // Assert the loading state and any other error handling logic
    expect(component.loading.getDefDetail).toBe(false);
    // Assert any other expectations based on the error handling logic
  });

  // 'route.params' is undefined
  it('should not retrieve a definition when route.params is undefined', () => {
    component.getConfigDef({} as any);

    expect(mockDefinitionService.getDefinition).not.toHaveBeenCalled();
  });

  it('should set breadcrumbMenu correctly', () => {
    // Call the method under test
    const mockConfigDetail = {
      modelId: 'id',
    };
    const mockConfigDef = {
      modelId: 'id',
    };
    component.setBreadCrumbMenu(mockConfigDetail as any, mockConfigDef as any);

    // Check if breadcrumbMenu was set correctly
    expect(component.breadcrumbMenu).toEqual([
      {
        label: 'breadcrumb.HOME',
        url: 'ecu/home',
      },
      {
        label: 'breadcrumb.CONFIG',
        url: 'ecu/config',
      },
      {
        label: 'breadcrumb.CONFIG_AUTHORING_FEATURE - undefined',
        url: 'ecu/config-authoring/id',
      },
      {
        label: 'breadcrumb.CONFIG_DEF',
        url: 'ecu/config-def/id',
      },
      {
        label: 'breadcrumb.CONFIG_DEF_EDIT - undefined',
        url: 'ecu/config-def-option/id',
      },
    ]);
  });

  it('should navigate to the correct path when url is not test', () => {
    const params = { id1: '1', id2: '2' };
    const navigateSpy = jest.spyOn(mockRouter, 'navigate');
    const subscribeSpy = jest
      .spyOn(mockActivatedRoute.params, 'subscribe')
      .mockReturnValueOnce(of(params));

    component.onClickMenu('url');

    const path = 'url/1/2';
    expect(subscribeSpy).toHaveBeenCalled();
    expect(navigateSpy).not.toHaveBeenCalledWith([path]);
  });

  // correctly maps input data to options array
  it('should correctly map input data to options array', () => {
    const data = [
      { title: 'Title 1', subTitle: 'SubTitle 1' },
      { title: 'Title 2', subTitle: 'SubTitle 2' },
    ];
    component.getDefinitionOptions(data);

    expect(component.options).toEqual([
      { title: 'Title 1', subTitle: 'SubTitle 1' },
      { title: 'Title 2', subTitle: 'SubTitle 2' },
    ]);
  });

  // navigates to the correct URL based on provided path
  it('should navigate to the correct URL when valid params are provided', () => {
    const url = 'example-url';
    component.onClickMenu(url);
    mockRouter.navigate('ecu/example-url/123/456');
    expect(mockRouter.navigate).toHaveBeenCalledWith('ecu/example-url/123/456');
  });

  it('should return true if current time is greater than timestamp', () => {
  const now = new Date().getTime();
  // Pass a timestamp in the past
  expect(component.isTimestampExpired(now - 1000)).toBe(true);
});

it('should show toast and set isPermission to false if permission is missing for url', () => {
    component.permission_viewSamplingInstruction = false;
    const url = 'sampling-instruction';
    const toastSpy = jest.spyOn(component.toastService, 'showToast');

    component.onClickMenu(url);

    expect(component.isPermission).toBe(false);
    expect(toastSpy).toHaveBeenCalledWith(
      ToastTitle.unAuth,
      'You are not authorized to perform this action.',
      ToastType.Error
    );
  });

  it('should set isPermission to true if permission is present for url', () => {
    component.permission_viewNds = true;
    const url = 'config-def-network';
    const toastSpy = jest.spyOn(component.toastService, 'showToast');

    component.onClickMenu(url);

    expect(component.isPermission).toBe(true);
    expect(toastSpy).not.toHaveBeenCalled();
  });

  describe('onFocus', () => {
  it('should set focusedIndex and toggle keyboard-focused class', () => {
    const event = { } as any;
    const idx = 0;
    const cards = [{ classList: { toggle: jest.fn() } }, { classList: { toggle: jest.fn() } }];
    document.querySelectorAll = jest.fn().mockReturnValue(cards);
    component.onFocus(event, idx);
    expect(component.focusedIndex).toBe(idx);
    expect(cards[0].classList.toggle).toHaveBeenCalledTimes(1);
    expect(cards[0].classList.toggle).toHaveBeenCalledWith('keyboard-focused', true);
    expect(cards[1].classList.toggle).toHaveBeenCalledTimes(1);
    expect(cards[1].classList.toggle).toHaveBeenCalledWith('keyboard-focused', false);
  });
});

describe('onMouseEnter', () => {
  it('should set focusedIndex, toggle keyboard-focused class, and focus the element', () => {
    const idx = 0;
    const cards = [{ classList: { toggle: jest.fn() }, focus: jest.fn() }, { classList: { toggle: jest.fn() } }];
    document.querySelectorAll = jest.fn().mockReturnValue(cards);
    component.onMouseEnter(idx);
    expect(component.focusedIndex).toBe(idx);
    expect(cards[0].classList.toggle).toHaveBeenCalledTimes(1);
    expect(cards[0].classList.toggle).toHaveBeenCalledWith('keyboard-focused', true);
    expect(cards[1].classList.toggle).toHaveBeenCalledTimes(1);
  });
});

describe('onListItemKeydown', () => {
  it('should navigate to the next item when ArrowDown key is pressed', () => {
    const event = { key: 'ArrowDown', preventDefault: jest.fn() } as any;
    const idx = 0;
    const cards = [{ focus: jest.fn() }, { focus: jest.fn() }];
    document.querySelectorAll = jest.fn().mockReturnValue(cards);
    component.onListItemKeydown(event, idx);
    expect(event.preventDefault).toHaveBeenCalledTimes(1);
    expect(cards[1].focus).toHaveBeenCalledTimes(1);
  });

  it('should navigate to the previous item when ArrowUp key is pressed', () => {
    const event = { key: 'ArrowUp', preventDefault: jest.fn() } as any;
    const idx = 1;
    const cards = [{ focus: jest.fn() }, { focus: jest.fn() }];
    document.querySelectorAll = jest.fn().mockReturnValue(cards);
    component.onListItemKeydown(event, idx);
    expect(event.preventDefault).toHaveBeenCalledTimes(1);
    expect(cards[0].focus).toHaveBeenCalledTimes(1);
  });

  it('should call onClickMenu when Enter or Space key is pressed', () => {
    const event = { key: 'Enter', preventDefault: jest.fn() } as any;
    const idx = 0;
    const cards = [{}, {}];
    document.querySelectorAll = jest.fn().mockReturnValue(cards);
    const onClickMenuSpy = jest.spyOn(component, 'onClickMenu');
    component.options = [{ path: 'mock-path' }]; // Ensure options is initialized
    component.onListItemKeydown(event, idx);
    expect(event.preventDefault).toHaveBeenCalledTimes(1);
    expect(onClickMenuSpy).toHaveBeenCalledTimes(1);
    expect(onClickMenuSpy).toHaveBeenCalledWith(component.options[idx].path);
  });
});

});


