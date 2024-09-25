import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { MatDialog , MatDialogRef } from '@angular/material/dialog';
import { Router, ActivatedRoute, convertToParamMap } from '@angular/router';
import { IntercomService } from './intercom.service';
import { LocalStorageService } from './local-storage.service';
import { BehaviorSubject, of } from 'rxjs';
import { COMPONENT_STATE } from '../kpit-component/models/all.enum';
import { PopupComponent } from '../popup/popup.component';

describe('IntercomService', () => {
  let service: IntercomService;
  let localStorageServiceSpy: jasmine.SpyObj<LocalStorageService>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let routerSpy: jasmine.SpyObj<Router>;
  let activatedRouteSpy: jasmine.SpyObj<ActivatedRoute>;

  // Helper function to get a valid COMPONENT_STATE
  function getValidComponentState(): COMPONENT_STATE {
    return Object.values(COMPONENT_STATE)[0];
  }

  beforeEach(() => {
    const localStorageSpy = jasmine.createSpyObj('LocalStorageService', ['setItem', 'getItem']);
    matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    const dialogAfterClosed = jasmine.createSpyObj('MatDialogRef',['close']);
    matDialogSpy.open.and.returnValue(dialogAfterClosed);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    activatedRouteSpy = jasmine.createSpyObj('ActivatedRoute', ['snapshot', 'queryParamMap']);
    
    Object.defineProperty(activatedRouteSpy, 'snapshot', {
      get: () => ({ queryParams: {} })
    });
    Object.defineProperty(activatedRouteSpy, 'queryParamMap', {
      get: () => of(convertToParamMap({}))
    });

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
  });

  it('should create IntercomService', () => {
    expect(service).toBeTruthy();
  });


  it('should show toaster', fakeAsync(() => {
    const toasterData = { 
      title: 'Test', 
      description: 'Test Description', 
      type: 'success',
      progressPercent: undefined  // Include this property
    };
    service.showToaster(toasterData.title, toasterData.description, toasterData.type, toasterData.progressPercent);
    tick();
    expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, { data: toasterData });
  }));
  it('should reset the model state', () => {
    service.resetModelState();
    expect(service['model']).toEqual({ versionId: jasmine.any(Number) });
  });

  it('should publish new values', () => {
    const key = 'testKey';
    const value = 'testValue';
    service.publish(key, value);
    expect(service['model'][key]).toBe(value);
  });

  it('should not publish if the value is unchanged', () => {
    const key = 'testKey';
    const value = 'testValue';
    service.publish(key, value);
    spyOn(service['intercom'].get(key), 'next');
    service.publish(key, value);
    expect(service['intercom'].get(key).next).not.toHaveBeenCalled();
  });

  it('should set doLogout', () => {
    spyOn(service, 'publish');
    service.doLogout = true;
    expect(service.publish).toHaveBeenCalledWith('LOGOUT', jasmine.any(Number));
    expect(service.publish).toHaveBeenCalledWith('LOGOUT', true);
  });

  it('should get onLogout', () => {
    const result = service.onLogout;
    expect(result).toBeTruthy();
    expect(result instanceof BehaviorSubject).toBeTruthy();
  });

  it('should set selected module', () => {
    spyOn(service, 'publish');
    const module = 'testModule';
    service.setSelectedModule(module);
    expect(service.publish).toHaveBeenCalledWith('selectedModule', module, null);
  });

  it('should set component state', () => {
    const componentSelector = 'testComponent';
    const newState = getValidComponentState();
    spyOn(service, 'persistState');
    spyOn(service, 'publish');
    service.setComponentState(componentSelector, newState);
    expect(service.componentState[componentSelector]).toBe(newState);
    expect(service.persistState).toHaveBeenCalled();
    expect(service.publish).toHaveBeenCalledWith(componentSelector, newState, null);
  });

  it('should subscribe to component state', () => {
    const componentSelector = 'testComponent';
    const result = service.subscribeComponentState(componentSelector);
    expect(result instanceof BehaviorSubject).toBeTruthy();
  });

  it('should persist state', () => {
    const validState = getValidComponentState();
    service.componentState = { testComponent: validState };
    service.persistState();
    expect(localStorageServiceSpy.setItem).toHaveBeenCalledWith('componentState', JSON.stringify(service.componentState));
  });

  it('should set and get persist', () => {
    const key = 'testKey';
    const value = { test: 'value' };
    service.setPersist(key, value);
    expect(localStorageServiceSpy.setItem).toHaveBeenCalledWith(key, JSON.stringify(value));
    
    localStorageServiceSpy.getItem.and.returnValue(JSON.stringify(value));
    const result = service.getPersist(key);
    expect(result).toEqual(value);
  });

  it('should handle getPersist for invalid JSON', () => {
    const key = 'invalidKey';
    localStorageServiceSpy.getItem.and.returnValue('invalid JSON');
    const result = service.getPersist(key);
    expect(result).toBeNull();
  });

  it('should retain state', () => {
    const validState = getValidComponentState();
    const state = { testComponent: validState };
    localStorageServiceSpy.getItem.and.returnValue(JSON.stringify(state));
    service.retainState();
    expect(service.componentState).toEqual(state);
  });

  it('should handle retain state when no state is stored', () => {
    localStorageServiceSpy.getItem.and.returnValue(null);
    service.retainState();
    expect(service.componentState).toEqual({});
  });

  it('should get intercom subscription on model key', () => {
    const key = 'testKey';
    const subject = new BehaviorSubject<any>(null);
    service['intercom'].set(key, subject);
    const result = service.getIntercomSubscriptionOnModelKey(key);
    expect(result).toBe(subject);
  });
});