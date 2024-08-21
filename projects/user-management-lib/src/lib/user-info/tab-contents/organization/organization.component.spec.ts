import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrganizationComponent } from './organization.component';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { of } from 'rxjs';

describe('OrganizationComponent', () => {
  let component: OrganizationComponent;
  let fixture: ComponentFixture<OrganizationComponent>;
  let userResourceService: UserResourceService;
  let intercomService: IntercomService;
  const mockResponse = {
    roleUserCountDTOs: [
      { roleName: 'Admin', usercount: 10 },
      { roleName: 'User', usercount: 5 }
    ]
  };
  const mockSelectedUser = { userId: '1', firstName: 'John', lastName: 'Doe' };

  beforeEach(async () => {
    const userResourceServiceStub = {
      getOrganizationUsingGET: jasmine.createSpy('getOrganizationUsingGET').and.returnValue(of(mockResponse))
    };

    const intercomServiceStub = {
      getPersist: jasmine.createSpy('getPersist').and.returnValue(mockSelectedUser)
    };

    TestBed.configureTestingModule({
      declarations: [OrganizationComponent],
      providers: [
        { provide: UserResourceService, useValue: userResourceServiceStub },
        { provide: IntercomService, useValue: intercomServiceStub }
      ]
    });;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrganizationComponent);
    component = fixture.componentInstance;
    userResourceService = TestBed.inject(UserResourceService);
    intercomService = TestBed.inject(IntercomService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  //start

  it('should initialize nodes with selectedUser and call getOrganizationUsingGET', () => {
    const userServ:UserResourceService = fixture.debugElement.injector.get(UserResourceService);

    component.ngOnInit();

    expect(component.selectedUser).toEqual({ firstName: 'John', lastName: 'Doe', userId: '1' });
    expect(userServ.getOrganizationUsingGET).toHaveBeenCalled();

  });

  //end

  it('should call getOrganizationUsingGET method with the user ID', () => {
    expect(userResourceService.getOrganizationUsingGET).toHaveBeenCalledWith('1');
  });

  it('should handle test event', () => {
    component.test('');
    expect(component.test).toBeTruthy('');
  });
});
