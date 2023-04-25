import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { LocalStorageService } from '../services/local-storage.service';
import { HeaderComponent } from './header.component';
import { MatMenuModule } from '@angular/material/menu';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({ doLogout: {} });
    const localStorageServiceStub = () => ({ getItem: string => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [HeaderComponent],
      imports :[MatMenuModule],
      providers: [
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: LocalStorageService, useFactory: localStorageServiceStub }
      ]
    });
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // it('ngOnInit', () => {
  //   spyOn(component, 'ngOnInit').and.callThrough();
  //   typeof (component.loggedInUser = []);
  //   component.ngOnInit();
  //   expect(component.ngOnInit).toHaveBeenCalled();
  // });

  it('logout', () => {
    spyOn(component, 'logout').and.callThrough();
    component.logout();
    expect(component.logout).toHaveBeenCalled();
  });

  // it('getCustomerProfileLetters', () => {
  //   spyOn(component, 'getCustomerProfileLetters').and.callThrough();
  //   component.getCustomerProfileLetters('');
  //   component.getProfileLetters('','');
  //   expect(component.getCustomerProfileLetters).toHaveBeenCalled();
  // });
});
