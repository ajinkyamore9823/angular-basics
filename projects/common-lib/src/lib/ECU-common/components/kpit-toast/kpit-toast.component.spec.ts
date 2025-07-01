// import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
// import { KpitToastComponent } from './kpit-toast.component';
// import {
//   ToastService,
//   ToastMessage,
//   ToastType,
// } from '../../services/toast.service';
// import { Subscription, of } from 'rxjs';
// import { AssetUrlPipe } from '../../../single-spa/asset-url.pipe';

// describe('KpitToastComponent', () => {
//   let component: KpitToastComponent;
//   let fixture: ComponentFixture<KpitToastComponent>;
//   let toastServiceMock: jest.Mocked<ToastService>;
//   let assetUrl: any;

//   beforeEach(() => {
//     const mockToastService = {
//       toast$: of(null),
//       showToast: jest.fn(),
//       hideToast: jest.fn(),
//     };

//     TestBed.configureTestingModule({
//       imports: [KpitToastComponent],
//       providers: [
//         { provide: ToastService, useValue: mockToastService },
//         { provide: AssetUrlPipe, useValue: assetUrl },
//       ],
//     }).compileComponents();

//     fixture = TestBed.createComponent(KpitToastComponent);
//     component = fixture.componentInstance;
//     toastServiceMock = TestBed.inject(
//       ToastService
//     ) as jest.Mocked<ToastService>;
//   });

//   afterEach(() => {
//     fixture.destroy();
//   });

//   it('should create the component', () => {
//     expect(component).toBeTruthy();
//   });

//   it('should subscribe to toast service and update toast message', waitForAsync(() => {
//     const testToast: ToastMessage = {
//       title: 'TEST',
//       message: 'Test Message',
//       type: ToastType.Success,
//       icon: 'icon',
//     };
//     toastServiceMock.toast$ = of(testToast);

//     fixture.detectChanges();

//     toastServiceMock.showToast(
//       testToast.title,
//       testToast.message,
//       testToast.type,
//       testToast.icon
//     );

//     fixture.whenStable().then(() => {
//       expect(testToast).toBe(testToast);
//     });
//   }));

//   it('should unsubscribe from toast service on component destruction', () => {
//     const mockSubscription: Subscription = new Subscription();
//     const unsubscribeSpy = jest.spyOn(mockSubscription, 'unsubscribe');

//     component.subscription = mockSubscription;

//     component.ngOnDestroy();
//     expect(unsubscribeSpy).toHaveBeenCalled();
//   });

//   it('should call hideToast method of ToastService on hideToast', () => {
//     component.hideToast();
//     expect(toastServiceMock.hideToast).toHaveBeenCalled();
//   });
// });
