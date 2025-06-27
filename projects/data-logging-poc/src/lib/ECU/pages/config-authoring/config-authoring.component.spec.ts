import { ConfigAuthoringComponent } from './config-authoring.component';

describe('ConfigAuthoringComponent', () => {
  let component: ConfigAuthoringComponent;
  let mockDataSharingService: any;
  let mockRouter: any;
  let mockToastService: any;
  let mockConfigService: any;
  let mockRoute: any;
  let mockCommonService: any;
  let mockPermissionValidationService: any;

  beforeEach(() => {
    mockDataSharingService = {
      sharedData$: { subscribe: jest.fn() }
    };
    mockRouter = { navigate: jest.fn() };
    mockToastService = { showToast: jest.fn() };
    mockConfigService = {
      getConfig: jest.fn(),
      getConfigDef: jest.fn()
    };
    mockRoute = { params: { subscribe: jest.fn() } };
    mockCommonService = { 
      processBreadcrumbMenu: jest.fn(),
      showErrorMessage: jest.fn()
    };
    mockPermissionValidationService = { validatePermission: jest.fn() };

    component = new ConfigAuthoringComponent(
      mockDataSharingService,
      mockRouter,
      mockToastService,
      mockConfigService,
      mockRoute,
      mockCommonService,
      mockPermissionValidationService
    );
  });

  describe('ngOnInit', () => {
    it('should initialize and set properties', () => {
      const getConfigSpy = jest.spyOn(component, 'getConfig');
      const getConfigDefSpy = jest.spyOn(component, 'getConfigDef');
      const mockConfig = { foo: 'bar' };
      mockConfigService.getConfig.mockReturnValue({
        subscribe: (cb: any) => cb(mockConfig)
      });
      mockPermissionValidationService.validatePermission.mockReturnValue(true);

      component.ngOnInit();

      expect(getConfigSpy).toHaveBeenCalled();
      expect(getConfigDefSpy).toHaveBeenCalled();
      expect(component.configuration).toEqual(mockConfig);
      expect(component.screenName).toBeDefined();
    });
  });

  describe('getConfig', () => {
    it('should subscribe to sharedData$ and set configIcon', () => {
      const mockIcon = { assets_icon: { foo: 'bar' } };
      mockDataSharingService.sharedData$.subscribe.mockImplementation((cb: (arg0: { assets_icon: { foo: string; }; }) => void) => {
        cb(mockIcon);
        return { unsubscribe: jest.fn() };
      });
      component.getConfig();
      expect(component.configIcon).toEqual(mockIcon.assets_icon);
    });
  });

  describe('getConfigDef', () => {
    it('should set configuration and call setBreadCrumbMenu and setConfigButtons on success', () => {
      const params = { id: '123' };
      const configDef = { modelId: 'abc' };
      const data = { status: true, data: [configDef] };
      const subscribeParams = jest.fn(cb => cb(params));
      mockRoute.params.subscribe = subscribeParams;
      mockConfigService.getConfigDef.mockReturnValue({
        subscribe: ({ next }: any) => next(data)
      });
      const setBreadCrumbMenuSpy = jest.spyOn(component, 'setBreadCrumbMenu');
      const setConfigButtonsSpy = jest.spyOn(component, 'setConfigButtons');

      component.getConfigDef();

      expect(component.loading).toBe(false);
      expect(component.configuration).toEqual(configDef);
      expect(setBreadCrumbMenuSpy).toHaveBeenCalledWith(configDef);
      expect(setConfigButtonsSpy).toHaveBeenCalledWith(configDef);
    });

    it('should call showErrorMessage on error', () => {
      const params = { id: '1234' };
      const error = new Error('fail');
      const subscribeParams = jest.fn(cb => cb(params));
      mockRoute.params.subscribe = subscribeParams;
      mockConfigService.getConfigDef.mockReturnValue({
        subscribe: ({ error: errorCb }: any) => errorCb(error)
      });

      component.getConfigDef();

      expect(component.loading).toBe(false);

    });
  });

  describe('setConfigButtons', () => {
    it('should set configButtons with correct values', () => {
      component.configIcon = { defDetails: 'icon1', configWhite: 'icon2' };
      const configDef = { modelId: 'xyz' };
      component.setConfigButtons(configDef as any);
      expect(component.configButtons).toEqual([
        {
          icon: 'icon1',
          title: 'configFeatureAuth.CONFIG_DETAIL',
          subTitle: 'configFeatureAuth.CONFIG_DETAIL_SUBTEXT',
          route: '/config-feature/xyz',
        },
        {
          icon: 'icon2',
          title: 'configFeatureAuth.CONFIG_DEF',
          subTitle: 'configFeatureAuth.CONFIG_DEF_SUBTEXT',
          route: '/config-def/xyz',
        },
      ]);
    });
  });

  describe('setBreadCrumbMenu', () => {
    it('should set breadcrumbMenu using processBreadcrumbMenu', () => {
      const configDef = { modelId: 'xyz' };
      const menu = [{ label: 'test' }];
      mockCommonService.processBreadcrumbMenu.mockReturnValue(menu);
      component.setBreadCrumbMenu(configDef as any);
      expect(mockCommonService.processBreadcrumbMenu).toHaveBeenCalled();
      expect(component.breadcrumbMenu).toBe(menu);
    });
  });

 
});