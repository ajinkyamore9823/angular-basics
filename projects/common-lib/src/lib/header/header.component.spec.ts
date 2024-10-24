import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { LocalStorageService } from '../services/local-storage.service';
import { HeaderComponent } from './header.component';
import { MatMenuModule } from '@angular/material/menu';
import { TranslateModule } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let localStorageService: Partial<LocalStorageService>;

  beforeEach(() => {
    const intercomServiceStub = () => ({  
      doLogout: {},
      getPersist: string => ({ Name: {} }),
      publish: (string, any) => ({})
     });
    const localStorageServiceStub = () => ({ getItem: string => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [HeaderComponent],
      imports :[MatMenuModule,TranslateModule.forRoot(),RouterModule.forRoot([])],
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

  it('should set the loggedInUser and call getCustomerProfileLetters if authTokens and userData exist in localStorage', () => {
    // Arrange
    const firstName = 'John';
    const lastName = 'Doe';
    const mockUser = { firstName, lastName };
    const mockLocalStorageService = TestBed.inject(LocalStorageService);
    spyOn(mockLocalStorageService, 'getItem').and.callFake((key: string) => {
      if (key === 'authTokens') {
        return 'mockAuthToken';
      } else if (key === 'userData') {
        return JSON.stringify(mockUser);
      }
      return null;
    });

    spyOn(component, 'getCustomerProfileLetters');

    // Act
    component.ngOnInit();

    // Assert
    // expect(mockLocalStorageService.getItem).toHaveBeenCalledTimes(3);
    expect(mockLocalStorageService.getItem).toHaveBeenCalledWith('authTokens');
    expect(mockLocalStorageService.getItem).toHaveBeenCalledWith('userData');
    expect(component.loggedInUser).toEqual(mockUser);
    expect(component.getCustomerProfileLetters).toHaveBeenCalledWith(`${firstName} ${lastName}`);
  });

  it('logout', () => {
    spyOn(component, 'logout').and.callThrough();
    component.logout();
    expect(component.logout).toHaveBeenCalled();
  });

  it('should call getProfileLetters with the correct name when name has one word', () => {
    // Arrange
    const name = 'John';

    spyOn(component, 'getProfileLetters');

    // Act
    component.getCustomerProfileLetters(name);

    // Assert
    expect(component.getProfileLetters).toHaveBeenCalledTimes(1);
    expect(component.getProfileLetters).toHaveBeenCalledWith(name, name);
  });

  it('should return the correct initials when both firstName and lastName are provided', () => {
    // Arrange
    const firstName = 'John';
    const lastName = 'Doe';

    // Act
    const result = component.getProfileLetters(firstName, lastName);

    // Assert
    expect(result).toEqual('JD');
  });

  it('should call getProfileLetters with first and last names when name has multiple words', () => {
    const name = 'John Doe Smith';
    spyOn(component, 'getProfileLetters');
    component.getCustomerProfileLetters(name);
  
    expect(component.getProfileLetters).toHaveBeenCalledTimes(1);
    expect(component.getProfileLetters).toHaveBeenCalledWith('John', 'Smith');
  });

});
