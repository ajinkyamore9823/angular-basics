import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardListSidebarComponent } from './card-list-sidebar.component';
import { VehicleResourceService } from 'api-lib';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { HttpClientModule } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute } from '@angular/router';
import { of, Subscription } from 'rxjs';
import { NO_ERRORS_SCHEMA, SimpleChanges } from '@angular/core';
import { PaginationComponent } from '../pagination/pagination.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('CardListSidebarComponent', () => {
  let component: CardListSidebarComponent;
  let fixture: ComponentFixture<CardListSidebarComponent>;
  let vehicleResourceService: VehicleResourceService;
  let localStorageService: LocalStorageService;
  let intercomService: IntercomService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardListSidebarComponent ],
      imports: [
        HttpClientModule,
        MatDialogModule,
        RouterTestingModule
      ],
      providers: [
        VehicleResourceService,
        LocalStorageService,
        IntercomService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    // Inject the dependencies
    vehicleResourceService = TestBed.inject(VehicleResourceService);
    localStorageService = TestBed.inject(LocalStorageService);
    intercomService = TestBed.inject(IntercomService);
    fixture = TestBed.createComponent(CardListSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});




describe('CardListSidebarComponent', () => {
  let component: CardListSidebarComponent;
  let fixture: ComponentFixture<CardListSidebarComponent>;
  let mockVehicleResourceService;
  let mockLocalStorageService;
  let mockIntercomService;
  let mockActivatedRoute;

  beforeEach(async () => {
    mockVehicleResourceService = jasmine.createSpyObj(['getVehicleUsingGET']);
    mockLocalStorageService = jasmine.createSpyObj(['getItem', 'setItem']);
    mockIntercomService = jasmine.createSpyObj(['getISub', 'getPersist']);
    mockActivatedRoute = {
      paramMap: of(new Map().set('fleetId', '123'))
    };

    await TestBed.configureTestingModule({
      declarations: [CardListSidebarComponent],
      providers: [
        { provide: VehicleResourceService, useValue: mockVehicleResourceService },
        { provide: LocalStorageService, useValue: mockLocalStorageService },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        TranslateService
      ],
      imports: [
        TranslateModule.forRoot()
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CardListSidebarComponent);
    component = fixture.componentInstance;

    // Mock localStorage getItem return value
    mockLocalStorageService.getItem.and.returnValue(JSON.stringify('trip-mgmt'));

    // Mock IntercomService subscription
    mockIntercomService.getISub.and.returnValue(of({ customerId: '12345' }));

    // Mock VehicleResourceService method
    mockVehicleResourceService.getVehicleUsingGET.and.returnValue(of([]));

    // Mock IntercomService getPersist
    mockIntercomService.getPersist.and.returnValue(null);

    fixture.detectChanges(); // Trigger initial data binding
  });

  afterEach(() => {
    if (component.selectedCustomerSubscription) {
      component.selectedCustomerSubscription.unsubscribe();
    }
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize selectedModule and call getVehicleList on ngOnInit', () => {
    spyOn(component, 'getVehicleList');

    component.ngOnInit();

    expect(component.selectedModule).toEqual('trip-mgmt');
    expect(component.showvehicles).toBeTruthy();
    expect(mockIntercomService.getISub).toHaveBeenCalledWith('selectedCustomer');
    expect(component.selectedCustomerId).toEqual('12345');
    expect(component.getVehicleList).toHaveBeenCalledWith('123');
  });

  it('should call unsubscribe on ngOnDestroy', () => {
    component.selectedCustomerSubscription = new Subscription();
    spyOn(component.selectedCustomerSubscription, 'unsubscribe');

    component.ngOnDestroy();

    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

  it('should call getVehicleList with correct fleetId from route params', () => {
    spyOn(component, 'getVehicleList');

    component.ngOnInit();

    expect(component.getVehicleList).toHaveBeenCalledWith('123');
  });

  

});
