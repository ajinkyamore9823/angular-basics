import { async, ComponentFixture, TestBed, fakeAsync, flush } from '@angular/core/testing';

import { VehicleListComponent } from './vehicle-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { DataTablesModule } from 'angular-datatables';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonLibModule, DataTableConfigService, ErrorHandlingService } from 'common-lib';
import { FleetvehicleService, FleetVehicleResponse } from 'api-lib';
import { Router } from '@angular/router';
import { AuthState, AuthenticationService } from 'authentication-lib';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { throwError } from 'rxjs';

const vehicleList = {
  totalItems: 3,
  items: [
    {
      vehicleId: '899de858-bcae-442a-86bc-6ac1abc11a2d',
      licensePlate: 'MH12AB9988',
      model: 'Creta',
      brand: 'Hyundai',
      registrationDate: 1575138600000,
      vehicleType: 'SUV',
      vin: '1234567890',
      address: {
        street: 'Dijkstraat 197',
        houseNumber: '9093',
        zipCode: '2430',
        city: 'Eindhout',
        country: 'Belgium'
      }
    },
    {
      vehicleId: 'd082b388-31cc-4330-aca6-97d0f6f6a146',
      licensePlate: 'MH12AB9988',
      model: 'Creta',
      brand: 'Hyundai',
      registrationDate: 1575138600000,
      vehicleType: 'SUV',
      vin: '1234567890',
      address: {
        street: 'Dijkstraat 197',
        houseNumber: '9093',
        zipCode: '2430',
        city: 'Eindhout',
        country: 'Belgium'
      }
    },
    {
      vehicleId: '99b4f090-25ff-4e02-85ba-68ed5c3e5bbd',
      licensePlate: 'MH12AB9988',
      model: 'Creta',
      brand: 'Hyundai',
      registrationDate: 1575138600000,
      vehicleType: 'SUV',
      vin: '1234567890',
      address: {
        street: 'Dijkstraat 197',
        houseNumber: '9093',
        zipCode: '2430',
        city: 'Eindhout',
        country: 'Belgium'
      }
    }
  ]
};

class MockFleetvehicleServiceSuccess {
  getFleetVehicles(fleetOperatorId: string, observe?: 'body', reportProgress?: boolean) {
    return of(vehicleList);
  }
}

class MockFleetvehicleServiceError {
  getFleetVehicles(fleetOperatorId: string, observe?: 'body', reportProgress?: boolean) {
    return throwError('error');
  }
}

class MockAuthService {
  authState = of({ fleetOperatorId: 'sdferfer' } as AuthState);
}

describe('VehicleListComponent', () => {
  let component: VehicleListComponent;
  let fixture: ComponentFixture<VehicleListComponent>;
  let dataTableConfigService: DataTableConfigService;
  let router: Router;

  const setup = (httpMock) => {
    TestBed.configureTestingModule({
      declarations: [VehicleListComponent],
      imports: [
        DataTablesModule,
        HttpClientTestingModule,
        RouterTestingModule,
        SharedMaterialLibModule,
        ReactiveFormsModule,
        FormsModule,
        CommonLibModule,
        BrowserAnimationsModule,
      ],
      providers: [
        DataTableConfigService,
        ErrorHandlingService,
        { provide: AuthenticationService, useClass: MockAuthService },
        { provide: FleetvehicleService, useClass: httpMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleListComponent);
    component = fixture.componentInstance;

    const column = component.createDatatableColumn();
    const dtOptions: DataTables.Settings = {
      responsive: true,
      searching: true,
      lengthChange: false,
      info: true,
      dom: 'lrtip',
      autoWidth: false,
      pagingType: 'full_numbers',
      pageLength: 8,
      language: {
        paginate: {
          next: '<i class="fa fa-caret-right" aria-hidden="true"></i>',
          previous: '<i class="fa fa-caret-left" aria-hidden="true"></i>',
          first: 'First',
          last: 'Last'
        },
        processing: '',
        loadingRecords: '',
        zeroRecords: '',
        emptyTable: 'No Data Available'
      },
      columns: column,
      columnDefs: [
        { orderable: false, targets: 'action' },
        { searchable: false, targets: 'action' },
        { defaultContent: '-', targets: [0, 1, 2, 3, 4, 5, 6] }
      ],
      search: {
        smart: false
      },
      infoCallback: (settings, start: number, end: number, mnax: number, total: number, pre: string) => {
        return 'Displaying page';
      }
    };

    dataTableConfigService = TestBed.get(DataTableConfigService);
    spyOn(dataTableConfigService, 'generateDtOption').and.returnValue(dtOptions);
    router = TestBed.get(Router);
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    fixture.detectChanges();
  };

  it('should create', () => {
    setup(MockFleetvehicleServiceSuccess);
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should get vehicle list', fakeAsync(() => {
    setup(MockFleetvehicleServiceSuccess);
    fixture.detectChanges();
    flush();
    fixture.whenStable().then(() => {
      expect(component.vehicles).toEqual(vehicleList.items as FleetVehicleResponse[]);
    });
  }));

  afterEach(() => {
    TestBed.resetTestingModule();
  });
  
  it('should return error from vehicle list', fakeAsync(() => {
    setup(MockFleetvehicleServiceError);
    fixture.detectChanges();
    flush();
    fixture.whenStable().then(() => {
      expect(component.vehicles).toEqual([]);
    });
  }));


});
