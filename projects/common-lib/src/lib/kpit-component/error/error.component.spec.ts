import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorComponent } from './error.component';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { ErrorType, ErrorTypeMessages } from '../models/error-config.model';

describe('ErrorComponent', () => {
  let component: ErrorComponent;
  let fixture: ComponentFixture<ErrorComponent>;

  const setup = async (queryParams) => {
    TestBed.configureTestingModule({
      declarations: [ ErrorComponent ],
      imports: [RouterTestingModule],
      providers: [ {
        provide: ActivatedRoute, useValue: {
          queryParams: of(queryParams)
        }
      }]
    })
    .compileComponents();
    fixture = TestBed.createComponent(ErrorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  };

  it('should create in ACCESS_DENIED case', () => {
    setup({type: ErrorType.ACCESS_DENIED, title: ErrorTypeMessages.ACCESS_DENIED_TITLE, description: ErrorTypeMessages.ACCESS_DENIED_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.ACCESS_DENIED_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.ACCESS_DENIED_DESCRIPTION);
  });

  it('should create in UNABLE_TO_CONNECT case', () => {
    setup({type: ErrorType.UNABLE_TO_CONNECT, title: ErrorTypeMessages.UNABLE_TO_CONNECT_TITLE, description: ErrorTypeMessages.UNABLE_TO_CONNECT_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.UNABLE_TO_CONNECT_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.UNABLE_TO_CONNECT_DESCRIPTION);
  });

  it('should create in DATA_NOT_AVAILABLE case', () => {
    setup({type: ErrorType.DATA_NOT_AVAILABLE, title: ErrorTypeMessages.DATA_NOT_AVAILABLE_TITLE, description: ErrorTypeMessages.DATA_NOT_AVAILABLE_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.DATA_NOT_AVAILABLE_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.DATA_NOT_AVAILABLE_DESCRIPTION);
  });

  it('should create in UNKNOWN_ERROR case', () => {
    setup({type: ErrorType.UNKNOWN_ERROR, title: ErrorTypeMessages.UNKNOWN_ERROR_TITLE, description: ErrorTypeMessages.UNKNOWN_ERROR_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.UNKNOWN_ERROR_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.UNKNOWN_ERROR_DESCRIPTION);  
  });

  it('should create in PAGE_NOT_FOUND case', () => {
    setup({type: ErrorType.PAGE_NOT_FOUND, title: ErrorTypeMessages.PAGE_NOT_FOUND_TITLE, description: ErrorTypeMessages.PAGE_NOT_FOUND_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.PAGE_NOT_FOUND_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.PAGE_NOT_FOUND_DESCRIPTION);  
  });

  it('should create in NO_DRIVERS case', () => {
    setup({type: ErrorType.NO_DRIVERS, title: ErrorTypeMessages.NO_DRIVERS_TITLE, description: ErrorTypeMessages.NO_DRIVERS_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.NO_DRIVERS_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.NO_DRIVERS_DESCRIPTION);  
  });

  it('should create in NO_FLEET_MANAGERS case', () => {
    setup({type: ErrorType.NO_FLEET_MANAGERS, title: ErrorTypeMessages.NO_FLEET_MANAGERS_TITLE, description: ErrorTypeMessages.NO_FLEET_MANAGERS_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.NO_FLEET_MANAGERS_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.NO_FLEET_MANAGERS_DESCRIPTION);   
  });

  it('should create in NO_FLEET_ADMIN case', () => {
    setup({type: ErrorType.NO_FLEET_ADMIN, title: ErrorTypeMessages.NO_FLEET_ADMIN_TITLE, description: ErrorTypeMessages.NO_FLEET_ADMIN_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.NO_FLEET_ADMIN_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.NO_FLEET_ADMIN_DESCRIPTION);   
  });

  it('should create in NO_MANUALS case', () => {
    setup({type: ErrorType.NO_MANUALS, title: ErrorTypeMessages.NO_MANUALS_TITLE, description: ErrorTypeMessages.NO_MANUALS_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.NO_MANUALS_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.NO_MANUALS_DESCRIPTION);   
  });

  it('should create in NO_FAQS case', () => {
    setup({type: ErrorType.NO_FAQS, title: ErrorTypeMessages.NO_FAQS_TITLE, description: ErrorTypeMessages.NO_FAQS_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.NO_FAQS_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.NO_FAQS_DESCRIPTION);   
  });

  it('should create in NO_VEHICLES case', () => {
    setup({type: ErrorType.NO_VEHICLES, title: ErrorTypeMessages.NO_VEHICLES_TITLE, description: ErrorTypeMessages.NO_VEHICLES_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.NO_VEHICLES_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.NO_VEHICLES_DESCRIPTION);   
  });

  it('should create in NO_DEVICES case', () => {
    setup({type: ErrorType.NO_DEVICES, title: ErrorTypeMessages.NO_DEVICES_TITLE, description: ErrorTypeMessages.NO_DEVICES_DESCRIPTION, navigateUrl: 'nav'});
    expect(component).toBeTruthy();
    expect(component.errorTitle).toEqual(ErrorTypeMessages.NO_DEVICES_TITLE);
    expect(component.errorDescription).toEqual(ErrorTypeMessages.NO_DEVICES_DESCRIPTION);   
  });

  it('should goBack when navigateUrl is present', () => {
    setup({type: ErrorType.ACCESS_DENIED, title: ErrorTypeMessages.ACCESS_DENIED_TITLE, description: ErrorTypeMessages.ACCESS_DENIED_DESCRIPTION, navigateUrl: 'nav'});
    spyOn(component.router, 'navigate').and.callThrough();
    component.goBack();
    expect(component.router.navigate).toHaveBeenCalledWith([component.navigateUrl]);
  });

  it('should goBack when navigateUrl is not present', () => {
    setup({type: ErrorType.ACCESS_DENIED, title: ErrorTypeMessages.ACCESS_DENIED_TITLE, description: ErrorTypeMessages.ACCESS_DENIED_DESCRIPTION});
    spyOn(window.history, 'go');
    component.goBack();
    expect(window.history.go).toHaveBeenCalledWith(-2);
  });

  it('should goBack when navigateUrl is not present except ACCESS_DENIED case', () => {
    setup({type: ErrorType.NO_DEVICES, title: ErrorTypeMessages.ACCESS_DENIED_TITLE, description: ErrorTypeMessages.ACCESS_DENIED_DESCRIPTION});
    spyOn(window.history, 'back');
    component.goBack();
    expect(window.history.back).toHaveBeenCalled();
  });

  it('should goForward when forwardNavigationUrl is present', () => {
    setup({type: ErrorType.NO_DEVICES, title: ErrorTypeMessages.ACCESS_DENIED_TITLE,
          description: ErrorTypeMessages.ACCESS_DENIED_DESCRIPTION, forwardNavigationUrl: 'url'});
    spyOn(component.router, 'navigate').and.callThrough();
    component.goForward();
    expect(component.router.navigate).toHaveBeenCalledWith([component.forwardNavigationUrl],
                                        { queryParams: component.forwardNavigationQueryParams });
  });

  it('should not goForward when forwardNavigationUrl is null', () => {
    setup({type: ErrorType.NO_DEVICES, title: '', description: '', forwardNavigationUrl: null});
    spyOn(component.router, 'navigate').and.callThrough();
    component.goForward();
    expect(component.router.navigate).not.toHaveBeenCalledWith([component.forwardNavigationUrl]);
  });

  it('should not show error with empty queryParams', () => {
    setup({});
    expect(component).toBeTruthy();
  });

  it('should not show error with Invalid ErrorType', () => {
    setup({type: ErrorType.UNKNOWN_ERROR, title: null, description: null, forwardNavigationUrl: 'url'});
    expect(component.errorType).not.toEqual(null);
  });
  it('should set error icon, title and description for NO_APPLICATIONS error type', () => {
    setup({type: ErrorType.NO_APPLICATIONS});
    expect(component.errorIconUrl).toBe('assets/img/errors/documents_not_uploaded.svg');
    expect(component.errorTitle).toBe(ErrorTypeMessages.NO_APPLICATIONS_TITLE); 
    expect(component.errorDescription).toBe(ErrorTypeMessages.NO_APPLICATIONS_DESCRIPTION);
  });

  it('should set error icon, title and description for NO_FIRMWARES error type', () => {
    setup({type: ErrorType.NO_FIRMWARES});
    expect(component.errorIconUrl).toBe('assets/img/errors/documents_not_uploaded.svg');
    expect(component.errorTitle).toBe(ErrorTypeMessages.NO_FIRMWARES_TITLE);
    expect(component.errorDescription).toBe(ErrorTypeMessages.NO_FIRMWARES_DESCRIPTION);  
  });

  it('should set error icon, title and description for NO_DOCUMENTS error type', () => {
    setup({type: ErrorType.NO_DOCUMENTS});
    expect(component.errorIconUrl).toBe('assets/img/errors/documents_not_uploaded.svg'); 
    expect(component.errorTitle).toBe(ErrorTypeMessages.NO_DOCUMENTS_TITLE);
    expect(component.errorDescription).toBe(ErrorTypeMessages.NO_DOCUMENTS_DESCRIPTION);
  });

  it('should override default error title if provided in query params', () => {
    setup({type: ErrorType.ACCESS_DENIED, title: 'Custom error title'});
    expect(component.errorTitle).toBe('Custom error title');
  });

  it('should override default error description if provided in query params', () => {
    setup({type: ErrorType.ACCESS_DENIED, description: 'Custom error description'});
    expect(component.errorDescription).toBe('Custom error description');  
  });

  // it('should navigate forward when forwardNavigationUrl is provided', () => {
  //   setup({forwardNavigationUrl: 'forward/url', forwardNavigationQueryParams: {q: 1}});
  //   spyOn(component.router, 'navigate');
  //   component.goForward();
  //   expect(component.router.navigate).toHaveBeenCalledWith(
  //     ['forward/url'], 
  //     {queryParams: {q: 1}}
  //   );
  // });

  it('should not navigate forward when forwardNavigationUrl is not provided', () => {
    setup({forwardNavigationUrl: null});
    spyOn(component.router, 'navigate');
    component.goForward();
    expect(component.router.navigate).not.toHaveBeenCalled();
  });
});
