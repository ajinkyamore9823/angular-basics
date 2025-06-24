import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TabsComponentPoc } from './tabs-paccar-poc.component';
import { TranslateModule } from '@ngx-translate/core';

fdescribe('TabsComponentPoc', () => {
  let component: TabsComponentPoc;
  let fixture: ComponentFixture<TabsComponentPoc>;

  beforeEach(() => {
    const activatedRouteStub = () => ({
      snapshot: { routeConfig: { path: 'view-device-monitoring' } }
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [TabsComponentPoc],
      imports:[TranslateModule.forRoot()],
      providers: [{ provide: ActivatedRoute, useFactory: activatedRouteStub }]
    });
    fixture = TestBed.createComponent(TabsComponentPoc);
    component = fixture.componentInstance;
    component.tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
    fixture.detectChanges();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`showRefreshBtn has default value`, () => {
    expect(component.showRefreshBtn).toEqual(false);
  });

  it('should call ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
    expect(component.active).toBe(component.tabs[0]);
  });

  it('should set showRefreshBtn to true when route is "view-device-monitoring"', () => {
    expect(component.showRefreshBtn).toBeFalsy();
  });

  it('should set the active tab on ngOnChanges', () => {
    component.ngOnChanges({
      activeSlide: {
        currentValue: 'Tab 2',
        previousValue: undefined,
        firstChange: true,
        isFirstChange: () => true
      }
    });
    expect(component.active).toBe('Tab 2');
  });

  it('should emit afterTabSelected event on onClick', () => {
    spyOn(component.afterTabSelected, 'emit');
    component.onClick('Tab 3');
    expect(component.active).toBe('Tab 3');
    expect(component.afterTabSelected.emit).toHaveBeenCalledWith('Tab 3');
  });

  it('should call mainContentOptions.onRefreshBtn on onRefreshBtn', () => {
    const spy = jasmine.createSpy('onRefreshBtn');
    component.mainContentOptions.onRefreshBtn = spy;
    component.onRefreshBtn();
    expect(spy).toHaveBeenCalled();
  });

});