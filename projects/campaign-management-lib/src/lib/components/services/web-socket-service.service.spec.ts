import { TestBed } from '@angular/core/testing';
import { WebSocketServiceService } from "./web-socket-service.service";
import { RxStompService } from './rx-stomp.service';
import { BehaviorSubject, of, Subject } from 'rxjs';
import { RxStompState } from '@stomp/rx-stomp';
import { IMessage } from '@stomp/stompjs';

describe("WebSocketServiceService", () => {
  let service: WebSocketServiceService;
  let rxStompServiceMock: jasmine.SpyObj<RxStompService>;

  beforeEach(() => {
    const rxStompServiceSpy = jasmine.createSpyObj('RxStompService', ['configure', 'activate', 'watch']);
    rxStompServiceSpy.connected$ = new BehaviorSubject<RxStompState>(RxStompState.CLOSED);
    
    TestBed.configureTestingModule({
      providers: [
        WebSocketServiceService,
        { provide: RxStompService, useValue: rxStompServiceSpy }
      ]
    });
    
    service = TestBed.inject(WebSocketServiceService);
    rxStompServiceMock = TestBed.inject(RxStompService) as jasmine.SpyObj<RxStompService>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should configure and activate RxStompService on construction', () => {
    service = new WebSocketServiceService(rxStompServiceMock);

    expect(rxStompServiceMock.configure).toHaveBeenCalledTimes(4);
    expect(rxStompServiceMock.activate).toHaveBeenCalled();

    // Simulate connection
    (rxStompServiceMock.connected$ as BehaviorSubject<RxStompState>).next(RxStompState.OPEN);
  });

  describe('subscribeToTopic', () => {
    it('should subscribe to a topic and handle messages', (done) => {
      const topic = '/test/topic';
      const mockMessage: IMessage = {
        body: JSON.stringify({ data: 'test' }),
        ack: jasmine.createSpy('ack'),
        nack: jasmine.createSpy('nack'),
        command: '',
        headers: {},
        binaryBody: new Uint8Array(),
        isBinaryBody: false
      };
      const mockObservable = of(mockMessage);

      rxStompServiceMock.watch.and.returnValue(mockObservable);

      const callback = jasmine.createSpy('callback');

      service.subscribeToTopic(topic, callback);

      setTimeout(() => {
        expect(rxStompServiceMock.watch).toHaveBeenCalledWith(topic);
        expect(callback).toHaveBeenCalledWith({ data: 'test' });
        expect(service['subscriptions'][topic]).toBeTruthy();
        done();
      });
    });

    it('should handle subscription errors', (done) => {
      const topic = '/test/topic';
      const errorMessage = 'Subscription error';
      const mockObservable = new Subject<IMessage>();

      rxStompServiceMock.watch.and.returnValue(mockObservable);

      spyOn(console, 'error');

      service.subscribeToTopic(topic, () => {});

      mockObservable.error(new Error(errorMessage));

      setTimeout(() => {
        expect(console.error).toHaveBeenCalledWith('Error occurred while subscribing to WebSocket topic:', jasmine.any(Error));
        done();
      });
    });

    it('should handle subscription completion', (done) => {
      const topic = '/test/topic';
      const mockObservable = new Subject<IMessage>();

      rxStompServiceMock.watch.and.returnValue(mockObservable);

      spyOn(console, 'log');

      service.subscribeToTopic(topic, () => {});

      mockObservable.complete();

      setTimeout(() => {
        expect(console.log).toHaveBeenCalledWith('WebSocket subscription completed.');
        done();
      });
    });
  });

  describe('unsubscribeFromTopic', () => {
    it('should unsubscribe from a topic when connected', (done) => {
      const topic = '/test/topic';
      const mockSubscription = jasmine.createSpyObj('Subscription', ['unsubscribe']);
      service['subscriptions'][topic] = mockSubscription;

      spyOn(console, 'log');

      service.unsubscribeFromTopic(topic);

      (rxStompServiceMock.connected$ as BehaviorSubject<RxStompState>).next(RxStompState.OPEN);

      setTimeout(() => {
        expect(mockSubscription.unsubscribe).toHaveBeenCalled();
        expect(service['subscriptions'][topic]).toBeUndefined();
        expect(console.log).toHaveBeenCalledWith(`Unsubscribed from topic: ${topic}`);
        done();
      });
    });

    it('should warn when no active subscription is found', (done) => {
      const topic = '/non-existent/topic';

      spyOn(console, 'warn');

      service.unsubscribeFromTopic(topic);

      (rxStompServiceMock.connected$ as BehaviorSubject<RxStompState>).next(RxStompState.OPEN);

      setTimeout(() => {
        expect(console.warn).toHaveBeenCalledWith(`No active subscription found for topic: ${topic}`);
        done();
      });
    });

    it('should warn when WebSocket connection is not open', (done) => {
      const topic = '/test/topic';

      spyOn(console, 'warn');

      service.unsubscribeFromTopic(topic);

      (rxStompServiceMock.connected$ as BehaviorSubject<RxStompState>).next(RxStompState.CLOSED);

      setTimeout(() => {
        expect(console.warn).toHaveBeenCalledWith('WebSocket connection is not open. Unable to unsubscribe.');
        done();
      });
    });
  });
});