import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { IntercomService } from './intercom.service';
import { LocalStorageService } from './local-storage.service';
import { BehaviorSubject } from 'rxjs';

describe('IntercomService', () => {
  let service: IntercomService;
  let localStorageServiceSpy: jasmine.SpyObj<LocalStorageService>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let routerSpy: jasmine.SpyObj<Router>;
  let activatedRouteSpy: jasmine.SpyObj<ActivatedRoute>;

  beforeEach(() => {
    // Create spies for injected dependencies
    const localStorageSpy = jasmine.createSpyObj('LocalStorageService', ['setItem', 'getItem']);
    matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    // activatedRouteSnapshot = {
    //     snapshot: { queryParams: {} },
    //     queryParamMap: convertToParamMap({}), // add empty queryParams
    //   };
    TestBed.configureTestingModule({
      providers: [
        IntercomService,
        { provide: LocalStorageService, useValue: localStorageSpy },
        { provide: MatDialog, useValue: matDialogSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: activatedRouteSpy },
      ],
    });

    service = TestBed.inject(IntercomService);
    localStorageServiceSpy = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    activatedRouteSpy = TestBed.inject(ActivatedRoute) as jasmine.SpyObj<ActivatedRoute>;
  });

  it('should create IntercomService', () => {
    expect(service).toBeTruthy();
  });

  // it('should call toasterHook and retainState during construction', () => {
  //   expect(service['toasterHook']).toHaveBeenCalled();
  //   expect(service['retainState']).toHaveBeenCalled();
  // });

  it('should update the model state correctly', () => {
    // Initial model state
    const initialModel = { versionId: 123, data: 'updated data' };
    service['model'] = initialModel;

    // New model state to be merged with the initial model
    const newModelState = { data: 'updated data', additionalData: 'new data' };

    // Call the updateModelState method
    service.updateModelState(newModelState);

    // The model state should have been updated correctly
    const expectedModelState = { versionId: 123, data: 'updated data', additionalData: 'new data' };
    expect(service['model']).toEqual(expectedModelState);
  });

  it('should return the correct BehaviorSubject for the given key', () => {
    // Dummy data to set up in the intercom map
    const key1 = 'key1';
    const key2 = 'key2';

    const dummySubject1 = new BehaviorSubject<any>('Value for key1');
    const dummySubject2 = new BehaviorSubject<any>('Value for key2');

    // Set up dummy data in the intercom map
    service['intercom'].set(key1, dummySubject1);
    service['intercom'].set(key2, dummySubject2);

    // Call the getIntercomSubscriptionOnModelKey method with a key
    const returnedSubject1 = service.getIntercomSubscriptionOnModelKey(key1);
    const returnedSubject2 = service.getIntercomSubscriptionOnModelKey(key2);

    // Verify if the method returns the correct BehaviorSubject for the given key
    expect(returnedSubject1).toBe(dummySubject1);
    expect(returnedSubject2).toBe(dummySubject2);
  });


});
