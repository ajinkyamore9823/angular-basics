import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { of } from 'rxjs';
import { CustomerAccountComponent } from './customer-account.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('CustomerAccountComponent', () => {
  let component: CustomerAccountComponent;
  let fixture: ComponentFixture<CustomerAccountComponent>;
  let userResourceService: UserResourceService;
  let intercomService: IntercomService;

  beforeEach(async () => {
    const intercomServiceStub = {
      getPersist: jasmine.createSpy('getPersist').and.returnValue({
        firstName: 'John',
        lastName: 'Doe',
        userId: '123'
      })
    };

    await TestBed.configureTestingModule({
      declarations: [CustomerAccountComponent],
      imports:[HttpClientTestingModule],
      providers: [
        { provide: UserResourceService },
        { provide: IntercomService, useValue: intercomServiceStub }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerAccountComponent);
    component = fixture.componentInstance;
    userResourceService = TestBed.inject(UserResourceService);
    intercomService = TestBed.inject(IntercomService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch and assign customers on initialization', () => {
    const mockSelectedUser = {
      userId: 123
    };
    const mockCustomers = {
      content: [
        {
          name: 'Customer 1',
          imageUrl: ''
        }
      ]
    };
    spyOn(userResourceService, 'getSpecificDetailsForCustomerUsingGET').and.returnValue(of(mockCustomers as any));
    component.ngOnInit();
    expect(intercomService.getPersist).toBeTruthy('selectedUser');
    expect(userResourceService.getSpecificDetailsForCustomerUsingGET).toBeTruthy(mockSelectedUser.userId);
    expect(component.customers).toEqual(mockCustomers);
    component.customers.content.forEach((cust) => {
      expect(cust.imageUrl).toBeDefined();
    });
  });
});
