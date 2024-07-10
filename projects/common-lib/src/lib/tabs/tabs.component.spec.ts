import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TabsComponent } from './tabs.component';
import { TranslateModule } from '@ngx-translate/core';

describe('TabsComponent', () => {
  let component: TabsComponent;
  let fixture: ComponentFixture<TabsComponent>;

  beforeEach(() => {
    const activatedRouteStub = () => ({});
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [TabsComponent],
      imports:[TranslateModule.forRoot()],
      providers: [{ provide: ActivatedRoute, useFactory: activatedRouteStub }]
    });
    fixture = TestBed.createComponent(TabsComponent);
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

  // it('ngOnInit', () => {
  //   spyOn(component, 'ngOnInit').and.callThrough();
  //   component.ngOnInit();
  //   expect(component.ngOnInit).toBeTruthy();
  // });

  it('should set the active tab', () => {
    expect(component.active).toEqual(component.tabs[0]);
  });

  it('onClick', () => {
    spyOn(component, 'onClick').and.callThrough();
    component.onClick('');
    expect(component.onClick).toHaveBeenCalled();
  });

  it('onRefreshBtn', () => {
    spyOn(component, 'onRefreshBtn').and.callThrough();
    component.onRefreshBtn();
    expect(component.onRefreshBtn).toHaveBeenCalled();
  });

});
