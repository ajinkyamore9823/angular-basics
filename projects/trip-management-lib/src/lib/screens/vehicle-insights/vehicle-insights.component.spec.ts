// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { IntercomService } from 'common-lib';
// import { VehicleInsightsComponent } from './vehicle-insights.component';
// import { BatteryRangeControllerService } from 'api-lib';
// import { of } from 'rxjs';
// import { ActivatedRoute, convertToParamMap } from '@angular/router';
// import { RouterTestingModule } from '@angular/router/testing';

// describe('VehicleInsightsComponent', () => {
//   let component: VehicleInsightsComponent;
//   let fixture: ComponentFixture<VehicleInsightsComponent>;

//   beforeEach(async () => {

//     const activatedRouteStub = {
//       paramMap: of(convertToParamMap({ vin: 'DY1SL65848Z411254' })),
//       snapshot: {
//         paramMap: convertToParamMap({ vin: 'DY1SL65848Z411254' }),
//       },
//       queryParamMap: of(convertToParamMap({})),  // Add this line to provide queryParamMap
//     };
    
//     await TestBed.configureTestingModule({
//       declarations: [ VehicleInsightsComponent ],
//       providers: [
//         { provide: BatteryRangeControllerService, useValue: jasmine.createSpyObj('BatteryRangeControllerService', ['getAllFleetInsightsUsingGET', 'getDetailsOfSohUsingGET', 'getDetailsOfTemperatureUsingGET', 'getAllTimeDegradationUsingGET']) },
//         { provide: IntercomService, useValue: jasmine.createSpyObj('IntercomService', ['setSelectedModule']) },
//         { provide: ActivatedRoute, useValue: activatedRouteStub },
//       ],
//       imports: [RouterTestingModule]
//     })
//     .compileComponents();
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(VehicleInsightsComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   // it('should create', () => {
//   //   expect(component).toBeTruthy();
//   // });
// });
