import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { SignalRService } from './signal-r.service';
import { LocalStorageService } from './local-storage.service';
import { CryptoServiceService } from './crypto-service.service';
import { HubConnection } from '@microsoft/signalr';

describe('SignalRService', () => {
  let service: SignalRService;
  let localStorageServiceSpy: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceSpy: jasmine.SpyObj<CryptoServiceService>;

  const mockConfig = {
    webhookEndpoint: 'http://test.com',
    webhookEvent: 'testEvent',
    webhookReconnectionTimeoutInSeconds: 300,
    webhookReconnectionRetryDelayInSeconds: 5
  };

  beforeEach(() => {
    localStorageServiceSpy = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    cryptoServiceSpy = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    localStorageServiceSpy.getItem.and.returnValue(JSON.stringify(mockConfig));
    cryptoServiceSpy.decryptData.and.returnValue(mockConfig);

    TestBed.configureTestingModule({
      providers: [
        SignalRService,
        { provide: LocalStorageService, useValue: localStorageServiceSpy },
        { provide: CryptoServiceService, useValue: cryptoServiceSpy }
      ]
    });

    service = TestBed.inject(SignalRService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with decrypted config', () => {
    expect(service.webhookEndpoint).toBe(mockConfig.webhookEndpoint);
    expect(service.webhookEvent).toBe(mockConfig.webhookEvent);
    expect(service.webhookReconnectionTimeoutInSeconds).toBe(mockConfig.webhookReconnectionTimeoutInSeconds);
    expect(service.webhookReconnectionRetryDelayInSeconds).toBe(mockConfig.webhookReconnectionRetryDelayInSeconds);
  });

  it('should start connection', fakeAsync(() => {
    spyOn<any>(service, 'start').and.returnValue(Promise.resolve());
    service.startConnection();
    tick();
    expect(service.isConnectionClose).toBeFalsy();
    expect(service['start']).toHaveBeenCalled();
  }));

  it('should add transfer chart data listener', () => {
    const mockHubConnection = {
      on: jasmine.createSpy('on'),
      onreconnected: jasmine.createSpy('onreconnected')
    } as unknown as HubConnection;
    service['hubConnection'] = mockHubConnection;

    service.addTransferChartDataListener();
    
    expect(mockHubConnection.on).toHaveBeenCalledWith(service.webhookEvent, jasmine.any(Function));
    expect(mockHubConnection.onreconnected).toHaveBeenCalledWith(jasmine.any(Function));
  });

  it('should handle VehicleUpdateStatus event', () => {
    spyOn(service.statusChange, 'next');
    const mockHubConnection = {
      on: (event, callback) => {
        callback('id', 'VehicleUpdateStatus', 'subject', 'eventTime', JSON.stringify({ data: { test: 'value' } }));
      },
      onreconnected: jasmine.createSpy('onreconnected')
    } as unknown as HubConnection;
    service['hubConnection'] = mockHubConnection;

    service.addTransferChartDataListener();

    expect(service.data).toEqual({ test: 'value' });
    expect(service.statusChange.next).toHaveBeenCalledWith('change');
  });

  it('should handle reconnection', () => {
    spyOn(service.statusChange, 'next');
    const mockHubConnection = {
      on: jasmine.createSpy('on'),
      onreconnected: (callback) => callback('connectionId')
    } as unknown as HubConnection;
    service['hubConnection'] = mockHubConnection;

    service.addTransferChartDataListener();

    expect(service.statusChange.next).toHaveBeenCalledWith('reconnected');
  });

  it('should stop connection', fakeAsync(() => {
    const mockHubConnection = {
      stop: jasmine.createSpy('stop').and.returnValue(Promise.resolve())
    } as unknown as HubConnection;
    service['hubConnection'] = mockHubConnection;

    service.stopConnection();
    tick();
    
    expect(service.isConnectionClose).toBeTruthy();
    expect(mockHubConnection.stop).toHaveBeenCalled();
  }));
});