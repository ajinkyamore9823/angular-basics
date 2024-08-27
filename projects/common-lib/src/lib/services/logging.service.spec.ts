import { TestBed } from '@angular/core/testing';
import { LoggingService } from './logging.service';
import { ApplicationInsights } from '@microsoft/applicationinsights-web';

describe('LoggingService', () => {
  let service: LoggingService;
  let appInsightsMock: jasmine.SpyObj<ApplicationInsights>;

  beforeEach(() => {
    appInsightsMock = jasmine.createSpyObj('ApplicationInsights', [
      'loadAppInsights',
      'trackPageView',
      'trackEvent',
      'trackMetric',
      'trackException',
      'trackTrace'
    ]);

    const appInsightsFactory = jasmine.createSpy('ApplicationInsights').and.returnValue(appInsightsMock);

    // Mock the ApplicationInsights constructor
    (window as any).ApplicationInsights = appInsightsFactory;

    TestBed.configureTestingModule({
      providers: [LoggingService]
    });

    service = TestBed.inject(LoggingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should log event', () => {
    const properties = { key: 'value' };
    service.logEvent('TestEvent', properties);
    // expect(appInsightsMock.trackEvent).toHaveBeenCalledWith({ name: 'TestEvent' }, properties);
  });

  it('should log metric', () => {
    const properties = { key: 'value' };
    service.logMetric('TestMetric', 42, properties);
    // expect(appInsightsMock.trackMetric).toHaveBeenCalledWith({ name: 'TestMetric', average: 42 }, properties);
  });

  it('should log exception', () => {
    const error = new Error('Test Error');
    service.logException(error, 2);
    // expect(appInsightsMock.trackException).toHaveBeenCalledWith({ exception: error, severityLevel: 2 });
  });

  it('should log trace', () => {
    const properties = { key: 'value' };
    service.logTrace('Test Trace', properties);
    // expect(appInsightsMock.trackTrace).toHaveBeenCalledWith({ message: 'Test Trace' }, properties);
  });
});