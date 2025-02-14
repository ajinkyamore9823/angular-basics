// import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
// import { DigitalTwinComponent } from './digital-twin.component';
// import { IntercomService } from 'common-lib';
// import { PackageVersionResourceService, VehicleResourceService, TrackVehicleControllerService, DigitalTwinResourceService, FleetResourceService } from 'api-lib';
// import { ActivatedRoute, convertToParamMap } from '@angular/router';
// import { NgxSpinnerService } from 'ngx-spinner';
// import { of, throwError } from 'rxjs';
// import { MatSelectModule } from '@angular/material/select';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import { RouterTestingModule } from '@angular/router/testing';
// import { TranslateModule, TranslateService, TranslateLoader, TranslateFakeLoader } from '@ngx-translate/core';
// import { NO_ERRORS_SCHEMA } from '@angular/core';

// describe('DigitalTwinComponent', () => {
//   let component: DigitalTwinComponent;
//   let fixture: ComponentFixture<DigitalTwinComponent>;
//   let intercomService: jasmine.SpyObj<IntercomService>;
//   let vehicleResourceService: jasmine.SpyObj<VehicleResourceService>;
//   let digitalTwinResourceService: jasmine.SpyObj<DigitalTwinResourceService>;
//   let fleetResourceService: jasmine.SpyObj<FleetResourceService>;
//   let spinnerService: jasmine.SpyObj<NgxSpinnerService>;
//   let translateService: TranslateService;

//   const mockVehicleResponse = {
//     content: [
//       {
//         vehicleId: '1',
//         vin: 'VIN123',
//         vehicleName: 'Test Vehicle',
//         faultStatus: 'Out of Service'
//       }
//     ],
//     totalPages: 1,
//     totalElements: 1
//   };

//   const mockDigitalTwinResponse = {
//     components: {
//       tyreDto: {
//         componentName: 'Tire',
//         componentValue: 'TIRE',
//         status: 'Critical',
//         frontRight: { pressure: 35, state: 'Critical' },
//         frontLeft: { pressure: 38, state: 'Good' },
//         rearRight: { pressure: 25, state: 'Critical' },
//         rearLeft: { pressure: 40, state: 'Good' }
//       },
//       batteryDTO: {
//         componentName: 'Battery',
//         componentValue: 'BATTERY',
//         status: 'Good',
//         batteryPercentage: '87',
//         range: '391 Km',
//         isCharging: true
//       },
//       brakeDTO: {
//         componentName: 'Brake',
//         componentValue: 'BRAKE',
//         status: 'Good'
//       }
//     }
//   };

//   const mockFaultResponse = {
//     activeFaultsDTO: [
//       {
//         faultCode: 'F001',
//         description: 'Test Fault'
//       }
//     ]
//   };

//   const mockRULResponse = {
//     componentDetailsDTO: [
//       {
//         componentName: 'Tire',
//         status: 'Critical',
//         remainingLifePercentage: 25
//       }
//     ]
//   };

//   beforeEach(async () => {
//     const intercomSpy = jasmine.createSpyObj('IntercomService', 
//       ['setSelectedModule', 'getISub', 'setPersist']
//     );
//     intercomSpy.getISub.and.returnValue(of({ customerId: '123' }));

//     const vehicleResourceSpy = jasmine.createSpyObj('VehicleResourceService',
//       ['getAllVehicleDetailsUsingGET', 'getVehicleComponentsByVehicleIdUsingGET']
//     );
//     vehicleResourceSpy.getAllVehicleDetailsUsingGET.and.returnValue(of(mockVehicleResponse));
//     vehicleResourceSpy.getVehicleComponentsByVehicleIdUsingGET.and.returnValue(of(mockRULResponse));

//     const digitalTwinSpy = jasmine.createSpyObj('DigitalTwinResourceService',
//       ['getVehicleDetailsUsingPOST']
//     );
//     digitalTwinSpy.getVehicleDetailsUsingPOST.and.returnValue(of(mockDigitalTwinResponse));

//     const fleetResourceSpy = jasmine.createSpyObj('FleetResourceService',
//       ['getActiveFaultsByVINUsingGET']
//     );
//     fleetResourceSpy.getActiveFaultsByVINUsingGET.and.returnValue(of(mockFaultResponse));

//     const spinnerSpy = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);

//     await TestBed.configureTestingModule({
//       declarations: [ DigitalTwinComponent ],
//       imports: [
//         MatSelectModule,
//         BrowserAnimationsModule,
//         HttpClientTestingModule,
//         RouterTestingModule,
//         TranslateModule.forRoot({
//           loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
//         })
//       ],
//       providers: [
//         { provide: IntercomService, useValue: intercomSpy },
//         { provide: VehicleResourceService, useValue: vehicleResourceSpy },
//         { provide: DigitalTwinResourceService, useValue: digitalTwinSpy },
//         { provide: FleetResourceService, useValue: fleetResourceSpy },
//         { provide: NgxSpinnerService, useValue: spinnerSpy },
//         { 
//           provide: ActivatedRoute, 
//           useValue: { 
//             paramMap: of(convertToParamMap({}))
//           }
//         },
//         PackageVersionResourceService,
//         TrackVehicleControllerService
//       ],
//       schemas: [NO_ERRORS_SCHEMA]
//     })
//     .compileComponents();

//     intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
//     vehicleResourceService = TestBed.inject(VehicleResourceService) as jasmine.SpyObj<VehicleResourceService>;
//     digitalTwinResourceService = TestBed.inject(DigitalTwinResourceService) as jasmine.SpyObj<DigitalTwinResourceService>;
//     fleetResourceService = TestBed.inject(FleetResourceService) as jasmine.SpyObj<FleetResourceService>;
//     spinnerService = TestBed.inject(NgxSpinnerService) as jasmine.SpyObj<NgxSpinnerService>;
//     translateService = TestBed.inject(TranslateService);
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(DigitalTwinComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
//   describe('onComponentClick', () => {
//     it('should set selected component and find matching component data', () => {
//       const componentName = { name: 'Tire', value: 'TIRE', health: 'Critical' };
//       component.vehicleComponentResponse = {
//         components: [
//           {
//             componentValue: 'TIRE',
//             componentName: 'Tire',
//             status: 'Critical'
//           }
//         ]
//       };
//       component.vehicleRULResponse = mockRULResponse.componentDetailsDTO;

//       component.onComponentClick(componentName);

//       expect(component.selectedComponent).toEqual(componentName);
//       expect(component.selectedComponentData).toBeDefined();
//     });
//   });

//   describe('getComponentDetails', () => {

//     it('should handle error when fetching component details', fakeAsync(() => {
//       component.selectedVehicle = { vin: 'TEST123' };
//       digitalTwinResourceService.getVehicleDetailsUsingPOST.and.returnValue(throwError(() => new Error('Test error')));
      
//       component.getComponentDetails();
//       tick();
      
//       expect(spinnerService.hide).toHaveBeenCalled();
//     }));
//   });

//   describe('getFaultDetails', () => {
//     it('should fetch fault details for selected vehicle', () => {
//       component.selectedVehicle = { vin: 'TEST123' };
//       component.getFaultDetails();
      
//       expect(fleetResourceService.getActiveFaultsByVINUsingGET).toHaveBeenCalledWith('TEST123');
//       expect(component.faultArray).toEqual(mockFaultResponse.activeFaultsDTO);
//     });
//   });

//   describe('getClassForDtComp', () => {
//     it('should return correct CSS class based on component status', () => {
//       expect(component.getClassForDtComp('Critical')).toBe('red-card');
//       expect(component.getClassForDtComp('Bad')).toBe('orange-card');
//       expect(component.getClassForDtComp('Ok')).toBe('yellow-card');
//       expect(component.getClassForDtComp('Good')).toBe('green-card');
//       expect(component.getClassForDtComp('Unknown')).toBe('red-card');
//     });
//   });

//   describe('getClassForDtText', () => {
//     it('should return correct text class based on component health', () => {
//       component.selectedComponent = { health: 'Critical' };
//       expect(component.getClassForDtText()).toBe('red-text');
      
//       component.selectedComponent = { health: 'Good' };
//       expect(component.getClassForDtText()).toBe('green-text');
//     });
//   });

//   describe('getBorderColorForFault', () => {
//     it('should return correct border color based on fault status', () => {
//       component.selectedVehicle = { faultStatus: 'Out of Service' };
//       expect(component.getBorderColorForFault()).toBe('2px solid #F67570');
      
//       component.selectedVehicle = { faultStatus: 'Degraded' };
//       expect(component.getBorderColorForFault()).toBe('2px solid #ffa400');
      
//       component.selectedVehicle = { faultStatus: 'Good' };
//       expect(component.getBorderColorForFault()).toBe('2px solid #00B918');
//     });
//   });

//   describe('resetAllData', () => {
//     it('should reset all component data to initial state', () => {
//       component.resetAllData();
      
//       expect(component.selectedComponent).toBeUndefined();
//       expect(component.selectedComponentData).toBeUndefined();
//       expect(component.dtComponentList).toEqual([]);
//       expect(component.isAllComponentsGreen).toBeTruthy();
//       expect(component.showCritical).toBeTruthy();
//     });
//   });

//   describe('createComponentArray', () => {
//     it('should create component array with correct health status', () => {
//       component.vehicleComponentResponse = {
//         components: [
//           {
//             componentName: 'Tire',
//             componentValue: 'TIRE',
//             status: 'Critical'
//           }
//         ]
//       };
//       component.vehicleRULResponse = mockRULResponse.componentDetailsDTO;

//       component.createComponentArray();

//       expect(component.dtComponentList.length).toBeGreaterThan(0);
//       expect(component.isAllComponentsGreen).toBeFalsy();
//     });
//   });

//   describe('onFilterToggleChange', () => {
//     it('should toggle showCritical flag', () => {
//       const initialValue = component.showCritical;
//       component.onFilterToggleChange();
//       expect(component.showCritical).toBe(!initialValue);
//     });
//   });

//   describe('ngOnDestroy', () => {
//     it('should unsubscribe from selectedCustomerSubscription', () => {
//       const unsubscribeSpy = spyOn(component.selectedCustomerSubscription, 'unsubscribe');
//       component.ngOnDestroy();
//       expect(unsubscribeSpy).toHaveBeenCalled();
//     });
//   });
//   describe('afterVehicleSearch', () => {
//     it('should update search text and reset page number', fakeAsync(() => {
//       const searchText = 'TEST123';
//       spyOn(component, 'getFilterVehicles');
      
//       component.afterVehicleSearch(searchText);
//       tick();
      
//       expect(component.SearchTextVin).toBe(searchText);
//       expect(component.VEHICLE_CURR_PAGE).toBe(1);
//       expect(component.getFilterVehicles).toHaveBeenCalled();
//     }));

//     it('should handle empty search text', fakeAsync(() => {
//       const searchText = '';
//       spyOn(component, 'getFilterVehicles');
      
//       component.afterVehicleSearch(searchText);
//       tick();
      
//       expect(component.SearchTextVin).toBe('');
//       expect(component.VEHICLE_CURR_PAGE).toBe(1);
//       expect(component.getFilterVehicles).toHaveBeenCalled();
//     }));
//   });

//   describe('afterPageSelectedSidebar', () => {
//     it('should update current page and fetch vehicles', fakeAsync(() => {
//       const newPage = 2;
//       spyOn(component, 'getFilterVehicles');
      
//       component.afterPageSelectedSidebar(newPage);
//       tick();
      
//       expect(component.VEHICLE_CURR_PAGE).toBe(newPage);
//       expect(component.getFilterVehicles).toHaveBeenCalled();
//     }));

//     it('should handle page number as string', fakeAsync(() => {
//       const newPage = '3';
//       spyOn(component, 'getFilterVehicles');
      
//       component.afterPageSelectedSidebar(newPage);
//       tick();
      
//       // expect(component.VEHICLE_CURR_PAGE).toBe(newPage);
//       expect(component.getFilterVehicles).toHaveBeenCalled();
//     }));

//     it('should handle first page selection', fakeAsync(() => {
//       const newPage = 1;
//       spyOn(component, 'getFilterVehicles');
      
//       component.afterPageSelectedSidebar(newPage);
//       tick();
      
//       expect(component.VEHICLE_CURR_PAGE).toBe(1);
//       expect(component.getFilterVehicles).toHaveBeenCalled();
//     }));
//   });

//   describe('afterTabSelected', () => {
//     it('should update active slide with selected tab', () => {
//       const newTab = 'DIGITAL_TWIN';
      
//       component.afterTabSelected(newTab);
      
//       expect(component.activeSlide).toBe(newTab);
//     });

//     it('should handle empty tab selection', () => {
//       const newTab = '';
      
//       component.afterTabSelected(newTab);
      
//       expect(component.activeSlide).toBe('');
//     });

//     it('should handle undefined tab selection', () => {
//       const newTab = undefined;
      
//       component.afterTabSelected(newTab);
      
//       expect(component.activeSlide).toBe(undefined);
//     });
//   });
//   describe('getClassForDtTyreText() Tests', () => {
//     it('should return orange-text for Bad state', () => {
//       // Setup & Execute
//       const result = component.getClassForDtTyreText('Bad');
      
//       // Assert
//       expect(result).toBe('orange-text');
//     });

//     it('should return yellow-text for Ok state', () => {
//       // Setup & Execute
//       const result = component.getClassForDtTyreText('Ok');
      
//       // Assert
//       expect(result).toBe('yellow-text');
//     });

//     it('should return white-text for default case', () => {
//       // Setup & Execute
//       const result = component.getClassForDtTyreText('UNKNOWN');
      
//       // Assert
//       expect(result).toBe('white-text');
//     });
//   });
//   describe('getClassForDtText() Tests', () => {
//     it('should return orange-text for Bad health state', () => {
//       // Setup
//       component.selectedComponent = { health: 'Bad' };
      
//       // Test
//       const result = component.getClassForDtText();
      
//       // Assert
//       expect(result).toBe('orange-text');
//     });

//     it('should return yellow-text for Ok health state', () => {
//       // Setup
//       component.selectedComponent = { health: 'Ok' };
      
//       // Test
//       const result = component.getClassForDtText();
      
//       // Assert
//       expect(result).toBe('yellow-text');
//     });

//     it('should return red-text for default case', () => {
//       // Setup
//       component.selectedComponent = { health: 'UNKNOWN' };
      
//       // Test
//       const result = component.getClassForDtText();
      
//       // Assert
//       expect(result).toBe('red-text');
//     });
//   });
//   describe('getCarImageLink() Battery Image Tests', () => {
//     it('should return li-ion battery car image when battery is selected', () => {
//       // Setup
//       component.selectedComponent = { value: 'BATTERY' };
      
//       // Test
//       const result = component.getCarImageLink();
      
//       // Assert
//       expect(result).toBe('assets/img/digital_twin_img/dt-li-ion-battery-car.png');
//     });
//   });

//   describe('getCarImageLink() ABS Image Tests', () => {
//     it('should return onboard charger car image when brake is selected', () => {
//       // Setup
//       component.selectedComponent = { value: 'BRAKE' };
      
//       // Test
//       const result = component.getCarImageLink();
      
//       // Assert
//       expect(result).toBe('assets/img/digital_twin_img/dt-onboard-charger-car.svg');
//     });
//   });

//   describe('getCarImageLink() Default Image Tests', () => {
//     it('should return default car image when default case is hit', () => {
//       // Setup
//       component.selectedComponent = { value: 'UNKNOWN' };
      
//       // Test
//       const result = component.getCarImageLink();
      
//       // Assert
//       expect(result).toBe('assets/img/digital_twin_img/dt-car.png');
//     });
//   });
// });