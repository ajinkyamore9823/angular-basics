export const BASE_PATH = '/screens/data-logging/';

export class BreadcrumbConstants {
  /** Breadcrumb screen title */
  public static screenTitles = {
    HOME: 'breadcrumb.HOME',
    CONFIG: 'breadcrumb.CONFIG',
    CONFIG_AUTHORING: 'breadcrumb.CONFIG_AUTHORING',
    CONFIG_AUTHORING_FEATURE: 'breadcrumb.CONFIG_AUTHORING_FEATURE',
    CONFIG_DETAIL: 'breadcrumb.CONFIG_DETAIL',
    CONFIG_DEF: 'breadcrumb.CONFIG_DEF',
    CONFIG_DEF_EDIT: 'breadcrumb.CONFIG_DEF_EDIT',
    CONFIG_DEF_DETAILS: 'breadcrumb.CONFIG_DEF_DETAILS',
    CONFIG_DEF_NETWORK: 'breadcrumb.CONFIG_DEF_NETWORK',
    SAMPLING_INST: 'breadcrumb.SAMPLING_INST',
    SIMPLE_EVENT: 'breadcrumb.SIMPLE_EVENT',
    EXPORT: 'breadcrumb.EXPORT',
    EXPORT_CONFIG: 'breadcrumb.EXPORT_CONFIG',
  };

  /**
   *
   * @param Breadcrumb screen title for configuration screen
   *
   * */
  public static configuration = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'config',
      label: this.screenTitles.CONFIG,
    },
  ];

  /**
   *
   *
   * @param Breadcrumb screen title for configuration feature screen
   *
   * */
  public static config_feature = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'config',
      label: this.screenTitles.CONFIG,
    },
    {
      url: BASE_PATH + 'config-authoring/id',
      label: this.screenTitles.CONFIG_AUTHORING_FEATURE,
    },
  ];

  /**
   *
   * @param Breadcrumb screen title for configuration detail screen
   *
   * */
  public static config_Details = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'config',
      label: this.screenTitles.CONFIG,
    },
    {
      url: BASE_PATH + 'config-authoring/id',
      label: this.screenTitles.CONFIG_AUTHORING_FEATURE,
    },
    {
      url: BASE_PATH + 'config-feature/id',
      label: this.screenTitles.CONFIG_DETAIL,
    },
  ];

  /**
   *
   * @param Breadcrumb screen title for configuration Definition screen
   *
   * */
  public static definitions = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'config',
      label: this.screenTitles.CONFIG,
    },
    {
      url: BASE_PATH + 'config-authoring/id',
      label: this.screenTitles.CONFIG_AUTHORING_FEATURE,
    },
    {
      url: BASE_PATH + 'config-def/id',
      label: this.screenTitles.CONFIG_DEF,
    },
  ];

  /**
   *
   *
   * @param Breadcrumb screen title for configuration Definition screen
   *
   * */
  public static config_definitions = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'config',
      label: this.screenTitles.CONFIG,
    },
    {
      url: BASE_PATH + 'config-authoring/id',
      label: this.screenTitles.CONFIG_AUTHORING_FEATURE,
    },
    {
      url: BASE_PATH + 'config-def/id',
      label: this.screenTitles.CONFIG_DEF,
    },
    {
      url: BASE_PATH + 'config-def-option/id',
      label: this.screenTitles.CONFIG_DEF_EDIT,
    },
  ];

  /**
   *
   *  @param Breadcrumb screen title for configuration Definition detail screen
   *
   *  */
  public static config_definitions_edit = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'config',
      label: this.screenTitles.CONFIG,
    },
    {
      url: BASE_PATH + 'config-authoring/id',
      label: this.screenTitles.CONFIG_AUTHORING_FEATURE,
    },
    {
      url: BASE_PATH + 'config-def/id',
      label: this.screenTitles.CONFIG_DEF,
    },
    {
      url: BASE_PATH + 'config-def-option/id/id1',
      label: this.screenTitles.CONFIG_DEF_EDIT,
    },
    {
      url: BASE_PATH + 'config-def-detail/id/id1',
      label: this.screenTitles.CONFIG_DEF_DETAILS,
    },
  ];

  /**
   *
   *
   * @param Breadcrumb screen title for Network Selection screen
   *
   * */
  public static netWork_data_selection = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'config',
      label: this.screenTitles.CONFIG,
    },
    {
      url: BASE_PATH + 'config-authoring/id',
      label: this.screenTitles.CONFIG_AUTHORING_FEATURE,
    },
    {
      url: BASE_PATH + 'config-def/id',
      label: this.screenTitles.CONFIG_DEF,
    },
    {
      url: BASE_PATH + 'config-def-option/id/id1',
      label: this.screenTitles.CONFIG_DEF_EDIT,
    },
    {
      url: BASE_PATH + 'config-def-network/id/id1',
      label: this.screenTitles.CONFIG_DEF_NETWORK,
    },
  ];

  /**
   *
   *
   * @param Breadcrumb screen title for sampling instruction screen
   *
   * */
  public static sampling_instruction = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'config',
      label: this.screenTitles.CONFIG,
    },
    {
      url: BASE_PATH + 'config-authoring/id',
      label: this.screenTitles.CONFIG_AUTHORING_FEATURE,
    },
    {
      url: BASE_PATH + 'config-def/id',
      label: this.screenTitles.CONFIG_DEF,
    },
    {
      url: BASE_PATH + 'config-def-option/id/id1',
      label: this.screenTitles.CONFIG_DEF_EDIT,
    },
    {
      url: BASE_PATH + 'sampling-instruction/id/id1',
      label: this.screenTitles.SAMPLING_INST,
    },
  ];

  /**
   *
   *
   * @param Breadcrumb screen title for simple_event screen
   *
   * */
  public static simple_event = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'config',
      label: this.screenTitles.CONFIG,
    },
    {
      url: BASE_PATH + 'config-authoring/id',
      label: this.screenTitles.CONFIG_AUTHORING_FEATURE,
    },
    {
      url: BASE_PATH + 'config-def/id',
      label: this.screenTitles.CONFIG_DEF,
    },
    {
      url: BASE_PATH + 'config-def-option/id/id1',
      label: this.screenTitles.CONFIG_DEF_EDIT,
    },
    {
      url: BASE_PATH + 'simple-event/id/id1',
      label: this.screenTitles.SIMPLE_EVENT,
    },
  ];
/**
   *
   *
   * @param Breadcrumb screen title for export screen
   *
   * */
  public static export = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'export-option',
      label: this.screenTitles.EXPORT,
    },
  ];
/**
   *
   *
   * @param Breadcrumb screen title for export_configuration screen
   *
   * */
  public static export_configuration = [
    {
      url: BASE_PATH + 'home',
      label: this.screenTitles.HOME,
    },
    {
      url: BASE_PATH + 'export-option',
      label: this.screenTitles.EXPORT,
    },
    {
      url: BASE_PATH + 'export-configuration',
      label: this.screenTitles.EXPORT_CONFIG,
    },
  ];
}
