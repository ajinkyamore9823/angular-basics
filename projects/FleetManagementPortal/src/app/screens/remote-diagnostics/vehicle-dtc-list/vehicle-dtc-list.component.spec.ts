import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleDtcListComponent } from './vehicle-dtc-list.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { MatProgressButtonsModule } from 'mat-progress-buttons';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { RouterTestingModule } from '@angular/router/testing';
import { DtcControllerService, VehiclesDTO, ResetDtcDto,
        TriggerUpdateServiceForVehicleService, CurrentStatusOfUpdateForVehicleService, VehiclesUpdateDataService } from 'api-lib';
import { ErrorHandlingService, SnackBarService, TimeZoneService, Page, CryptoServiceService } from 'common-lib';
import { CommonModule } from '@angular/common';

class mockDtcControllerService {

}
class mockTriggerUpdateServiceForVehicleService {

}
class mockCurrentStatusOfUpdateForVehicleService {

}
class mockCryptoServiceService {

}
class mockVehiclesUpdateDataService {

}
class mockTimeZoneService {

}
class mockErrorHandlingService {

}

fdescribe('VehicleDtcListComponent', () => {
  let component: VehicleDtcListComponent;
  let fixture: ComponentFixture<VehicleDtcListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VehicleDtcListComponent ],
      imports: [
        NgbModule,
        CommonModule,
        SharedMaterialLibModule,
        CommonLibModule,
        NgxDatatableModule,
        ReactiveFormsModule,
        FormsModule,
        MatProgressButtonsModule,
        RouterTestingModule
      ],
      providers: [
                  { provide: DtcControllerService, useClass: mockDtcControllerService },
                  { provide: TriggerUpdateServiceForVehicleService, useClass: mockTriggerUpdateServiceForVehicleService },
                  { provide: CurrentStatusOfUpdateForVehicleService, useClass: mockCurrentStatusOfUpdateForVehicleService },
                  { provide: VehiclesUpdateDataService, useClass: mockVehiclesUpdateDataService },
                  { provide: ErrorHandlingService, useClass: mockErrorHandlingService }
                 ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VehicleDtcListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    let config: any = 'U2FsdGVkX1+j6t6VYJ5d2cyUpaKKxxFBvvn+6k1YfkvMiVXit8MLPqVi3Q6DzvOWSjusndjh9qZVKz2E86hgIbUVmN9pdeHinLmDqHeipLdgCqamtjAt2xuOaW6heqm3yEAGw0p1UJM60jhes22n7iClqRMc/VrCy8UZoZfGrCn0xnD1DZ17Xi3rXiobcbh/f+lMDjsVCL3CMiqLyUURxJbN11ZV83dpD5znpkZMo0E2i0gK0yLQ6+F3CFMwKWVrqOogGlrsiMDZpIy+LM6+q/e3erbcSMfeGdIR5iiptzvnes+xxjStZvzS9rln1jEp9gCLETuNJB/PYhea9wkOqR+xERlxtCaamee+Fjkq4x4b62ZH89fXmrNmyQ2CDpcquaXOCeDFGWW92vgZyTGUQnlDddncmO8PAXsNFSkAtbVfUcZfPZF2D2vYaYig/cMrcYxlTHmZUmu4oWdYUX8pS2l9sjfjbBysPVQLPSBXPcqxDJuLK4HMH6TBvgLfHlMD8nns+M9OgqZ9yU5D5yCwaRV2nQz9qP1NLSmM7HSdMMbjkD6lESCYR/6NmiEcS8v5AWFvANu4jOdZ8O4vsU1IKfOYM8VQ5U9wV/+sVxlXCnBBqwGVs2PL0IU2POUStF8o5l838c8KYFpvfjha2ImsGg7LqTga9H3VttYhQJFE4QVRL9lknzum2q7UDwyqQwrkR0QqWp3GXKaRQzjr24D2iFhKnVC1/iKjoCGe+73YZN8KyVGHxZPQktyMXwofH3XsZxZFXsz2NZCgoMpPtd8lBw==';
    const mockLocalStorage = {
      getItem: (key: string): string => {
        return key in config ? config[key] : null;
      },
      setItem: (key: string, value: string) => {
        config[key] = `${value}`;
      },
      removeItem: (key: string) => {
        delete config[key];
      },
      clear: () => {
        config = {};
      }
    };

    spyOn(localStorage, 'getItem')
    .and.callFake(mockLocalStorage.getItem);
    spyOn(localStorage, 'setItem')
      .and.callFake(mockLocalStorage.setItem);
    spyOn(localStorage, 'removeItem')
      .and.callFake(mockLocalStorage.removeItem);
    spyOn(localStorage, 'clear')
      .and.callFake(mockLocalStorage.clear);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
