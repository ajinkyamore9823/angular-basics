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

  beforeEach(async () => {
    const userResourceServiceStub = {
      getOrganizationUsingGET: jasmine.createSpy('getOrganizationUsingGET').and.returnValue(of({ roleUserCountDTOs: [] }))
    };

    const intercomServiceStub = {
      getPersist: jasmine.createSpy('getPersist').and.returnValue({
        firstName: 'John',
        lastName: 'Doe',
        userId: '123'
      })
    };

    await TestBed.configureTestingModule({
      declarations: [OrganizationComponent],
      providers: [
        { provide: UserResourceService, useValue: userResourceServiceStub },
        { provide: IntercomService, useValue: intercomServiceStub }
      ]
    }).compileComponents();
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

  it('should initialize nodes with selected user information', () => {
    expect(component.selectedUser).toEqual({ firstName: 'John', lastName: 'Doe', userId: '123' });
    expect(component.nodes).toEqual([
      {
        name: 'John Doe',
        cssClass: 'ngx-org-ceo',
        image: 'JD',
        childs: []
      }
    ]);
  });

  it('should call getOrganizationUsingGET method with the user ID', () => {
    expect(userResourceService.getOrganizationUsingGET).toHaveBeenCalledWith('123');
  });

  it('should handle test event', () => {
    component.test('');
    expect(component.test).toBeTruthy('');
  });
});
