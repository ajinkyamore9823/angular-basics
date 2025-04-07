// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { VehicleComponentMainPageComponent } from './vehicle-component-main-page.component';
// import { BatteryRangeControllerService } from 'api-lib';
// import { ActivatedRoute } from '@angular/router';
// import { RouterTestingModule } from '@angular/router/testing';
// import { of } from 'rxjs';
// import { HttpClientModule } from '@angular/common/http';
// import { TranslateModule, TranslateService } from '@ngx-translate/core';

// describe('VehicleComponentMainPageComponent', () => {
//   let component: VehicleComponentMainPageComponent;
//   let fixture: ComponentFixture<VehicleComponentMainPageComponent>;
//   let service: BatteryRangeControllerService;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       imports: [
//         RouterTestingModule,
//         HttpClientModule,
//         TranslateModule.forRoot(),
//       ],
//       declarations: [VehicleComponentMainPageComponent],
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
//     fixture = TestBed.createComponent(VehicleComponentMainPageComponent);
//     component = fixture.componentInstance;
//     service = TestBed.inject(BatteryRangeControllerService);
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
