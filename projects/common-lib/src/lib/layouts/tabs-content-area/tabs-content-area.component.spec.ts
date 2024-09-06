import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';
import { TabsContentAreaComponent } from './tabs-content-area.component';

describe('TabsContentAreaComponent', () => {
  let component: TabsContentAreaComponent;
  let fixture: ComponentFixture<TabsContentAreaComponent>;
  let intercomServiceStub: Partial<IntercomService>;

  beforeEach(() => {
    intercomServiceStub = {
      getPersist: jasmine.createSpy('getPersist').and.returnValue(100)
    };

    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [TabsContentAreaComponent],
      providers: [{ provide: IntercomService, useValue: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(TabsContentAreaComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize breadHeight in ngOnInit', () => {
    component.ngOnInit();
    expect(component.breadHeight).toBe(100);
    expect(intercomServiceStub.getPersist).toHaveBeenCalledWith('breadHeight');
  });

  it('should call afterTabSelected method from mainContentOptions', () => {
    const spy = spyOn(component.mainContentOptions, 'afterTabSelected');
    component.afterTabSelected('Test Tab');
    expect(spy).toHaveBeenCalledWith('Test Tab');
  });

  it('should call onEditClicked method from mainContentOptions', () => {
    const spy = spyOn(component.mainContentOptions, 'onEditClicked');
    component.onEditClicked();
    expect(spy).toHaveBeenCalled();
  });

  it('should call onCreateClicked method from mainContentOptions', () => {
    const spy = spyOn(component.mainContentOptions, 'onCreateClicked');
    component.onCreateClicked();
    expect(spy).toHaveBeenCalled();
  });

  it('should call onRefreshBtn method from mainContentOptions', () => {
    const spy = spyOn(component.mainContentOptions, 'onRefreshBtn');
    component.onRefreshBtn();
    expect(spy).toHaveBeenCalled();
  });

  it('should return correct create permission authority', () => {
    component.mainContentOptions.permissions = ['create', 'edit'];
    expect(component.getCreatePermissionAuthority()).toBe('create');
  });

  it('should return true if no create permissions are set', () => {
    component.mainContentOptions.permissions = [];
    expect(component.getCreatePermissionAuthority()).toBe(true);
  });

  it('should return correct cancel permission authority', () => {
    component.mainContentOptions.permissions = ['create', 'cancel'];
    expect(component.getCancelPermissionAuthority()).toBe('cancel');
  });

  it('should return true if no cancel permissions are set', () => {
    component.mainContentOptions.permissions = ['create'];
    expect(component.getCancelPermissionAuthority()).toBe(true);
  });
});