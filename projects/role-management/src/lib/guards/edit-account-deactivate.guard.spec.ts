import { TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditAccountDeactivateGuard } from './edit-account-deactivate.guard';
import { UnitScreenComponent } from '../screens/unit-screen/unit-screen.component';
import { ErrorHandlingService, IntercomService, PopupComponent, RouterEventsService, TOASTER_TYPES } from 'common-lib';
import { of } from 'rxjs';
import { FormBuilder, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RouterTestingModule } from '@angular/router/testing';
import { AccountResourceService, UnitPreferencesResourceService, UserResourceService } from 'api-lib';

class MockMatDialog {
    open() {
        return { afterClosed: () => of({ data: 'success' }) };
    }
}

describe('EditAccountDeactivateGuard', () => {
    let guard: EditAccountDeactivateGuard;
    let dialog: MatDialog;
    let component: UnitScreenComponent;
    let managePageLeaveSpy;


    let formBuilder: FormBuilder;
    let intercomService: jasmine.SpyObj<IntercomService>;
    let routerEventsService: jasmine.SpyObj<RouterEventsService>;
    let routerSpy: jasmine.SpyObj<Router>;
    let mockDialog: MockMatDialog;
    let translateService: jasmine.SpyObj<TranslateService>;

    beforeEach(() => {
        const router = jasmine.createSpyObj('Router', ['navigate']);
        router.navigate.and.returnValue(Promise.resolve(true));

        const routerEventsServiceStub = () => ({ getPreviousUrl: string => ({}) });

        const translateServiceStub = () => ({ use: string => ({}) });

        const intercomServiceStub = () => ({
            showToaster: (string, string1, eRROR) => ({}),
            getPersist: (string) => ({ id: 72 }),
            // setPersist: (string, resp) => ({}),
        });

        const unitPreferencesResourceServiceStub = () => ({
            getAllSystemUnitPreferencesUsingGET: (userId) => ({ subscribe: (callback) => callback({}) }),
            saveUserUnitPreferencesUsingPOST: () => ({ subscribe: (callback) => callback({}) }),
            deleteUserPreferencesUsingDELETE: (userId) => ({ subscribe: (callback) => callback({}) }),
        });

        const userResourceServiceStub = () => ({
            getUserDetailsByIdUsingGET: (userId) => ({ subscribe: (callback) => callback({}) }),
        });

        const accountResourceServiceStub = () => ({
            updateAccountSettingsUsingPOST: () => ({ subscribe: (callback) => callback({}) }),
        });

        const errorHandlingServiceStub = () => ({});

        TestBed.configureTestingModule({
            imports: [RouterTestingModule, FormsModule, ReactiveFormsModule, TranslateModule.forRoot(), MatDialogModule],
            providers: [
                EditAccountDeactivateGuard,
                { provide: MatDialog, useValue: jasmine.createSpyObj('MatDialog', ['open']) },
                UnitScreenComponent,


                { provide: MatDialog, useClass: MockMatDialog },
                { provide: Router, useValue: router },
                { provide: RouterEventsService, useFactory: routerEventsServiceStub },
                { provide: TranslateService, useFactory: translateServiceStub },
                { provide: IntercomService, useFactory: intercomServiceStub },
                {
                    provide: NG_VALUE_ACCESSOR,
                    multi: true,
                    useExisting: UnitScreenComponent,
                },
                { provide: UnitPreferencesResourceService, useFactory: unitPreferencesResourceServiceStub },

                { provide: UserResourceService, useFactory: userResourceServiceStub },
                { provide: AccountResourceService, useFactory: accountResourceServiceStub },

                { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
                FormBuilder,
                TranslateService
            ]
        });

        guard = TestBed.inject(EditAccountDeactivateGuard);
        dialog = TestBed.inject(MatDialog);
        component = TestBed.inject(UnitScreenComponent);

        mockDialog = TestBed.inject(MatDialog) as unknown as MockMatDialog;
        formBuilder = TestBed.inject(FormBuilder);
        intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
        routerEventsService = TestBed.inject(RouterEventsService) as jasmine.SpyObj<RouterEventsService>;
        translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
        routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    
        managePageLeaveSpy = spyOn(component, 'managePageLeaveForAccount');
    });

    it('should create', () => {
        expect(guard).toBeTruthy();
    });

    it('should allow deactivation when the component is ready to leave', () => {
        managePageLeaveSpy.and.returnValue(true);
        const result = guard.canDeactivate(component, {} as any, {} as any);
        expect(result).toBe(true);
    });

    it('should not allow deactivation when the component is not ready to leave', () => {
        managePageLeaveSpy.and.returnValue(false);
        spyOn(dialog, 'open').and.returnValue({
            afterClosed: () => of(true)
        } as any);
        const result = guard.canDeactivate(component, {} as any, {} as any);
        expect(result).toBeDefined();
        expect(dialog.open).toHaveBeenCalledTimes(1);
    });
});
