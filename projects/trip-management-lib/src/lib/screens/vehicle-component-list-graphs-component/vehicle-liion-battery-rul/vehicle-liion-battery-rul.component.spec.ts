// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { BatteryRangeControllerService } from 'api-lib';
// import { VehicleLiionBatteryRulComponent } from './vehicle-liion-battery-rul.component';
// import { ActivatedRoute } from '@angular/router';
// import { RouterTestingModule } from '@angular/router/testing';
// import { of } from 'rxjs';
// import { HttpClientModule } from '@angular/common/http';
// import { TranslateModule, TranslateService } from '@ngx-translate/core';

// describe('VehicleLiionBatteryRulComponent', () => {
//   let component: VehicleLiionBatteryRulComponent;
//   let fixture: ComponentFixture<VehicleLiionBatteryRulComponent>;
//   let service: BatteryRangeControllerService;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       imports: [
//         RouterTestingModule,
//         HttpClientModule,
//         TranslateModule.forRoot()
//       ],
//       declarations: [VehicleLiionBatteryRulComponent],
//       providers: [{
//         provide: ActivatedRoute,
//         useValue: {
//           snapshot: { paramMap: { get: () => 'mockedValue' } },  // Mocking the ActivatedRoute snapshot
//           queryParams: of({ id: 1 })  // Mocking the queryParams observable
//         }
//       },
//         BatteryRangeControllerService,
//         TranslateService
//       ],
//     });
//     fixture = TestBed.createComponent(VehicleLiionBatteryRulComponent);
//     component = fixture.componentInstance;
//     service = TestBed.inject(BatteryRangeControllerService);
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
