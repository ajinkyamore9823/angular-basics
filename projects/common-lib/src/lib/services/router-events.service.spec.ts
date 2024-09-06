import { TestBed } from '@angular/core/testing';
import { RouterEventsService } from './router-events.service';
import { Router, NavigationEnd } from '@angular/router';
import { Subject } from 'rxjs';

describe('RouterEventsService', () => {
  let service: RouterEventsService;
  let router: Router;
  let eventsSubject: Subject<any>;

  beforeEach(() => {
    eventsSubject = new Subject<any>();
    
    const routerMock = {
      url: '/initial',
      events: eventsSubject.asObservable()
    };

    TestBed.configureTestingModule({
      providers: [
        RouterEventsService,
        { provide: Router, useValue: routerMock }
      ]
    });

    service = TestBed.inject(RouterEventsService);
    router = TestBed.inject(Router);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize currentUrl with router.url', () => {
    expect(service.getCurrentUrl()).toBe('/initial');
  });

  it('should update previousUrl and currentUrl on NavigationEnd event', () => {
    eventsSubject.next(new NavigationEnd(1, '/page1', '/page1'));
    expect(service.getPreviousUrl()).toBe('/initial');
    expect(service.getCurrentUrl()).toBe('/page1');

    eventsSubject.next(new NavigationEnd(2, '/page2', '/page2'));
    expect(service.getPreviousUrl()).toBe('/page1');
    expect(service.getCurrentUrl()).toBe('/page2');
  });

  it('should not update URLs for non-NavigationEnd events', () => {
    eventsSubject.next({ id: 1, url: '/other' }); // Some other event
    expect(service.getPreviousUrl()).toBeUndefined();
    expect(service.getCurrentUrl()).toBe('/initial');
  });
});