import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ScrollabelTabsComponent } from './scrollabel-tabs.component';
import { of } from 'rxjs';

describe('ScrollabelTabsComponent', () => {
  let component: ScrollabelTabsComponent;
  let fixture: ComponentFixture<ScrollabelTabsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ScrollabelTabsComponent]
    });
    fixture = TestBed.createComponent(ScrollabelTabsComponent);
    component = fixture.componentInstance;
  });

  // it('can load instance', () => {
  //   expect(component).toBeTruthy();
  // });

  // it('should update selected index and emit selected tab', () => {
  //   const tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
  //   component.tabs = tabs;
  //   component.scrollable = true;
  //   component.selectedIndex = 0;
  //   component.activeTabIndex = 0;

  //   const emitSelectedTabSpy = spyOn(component.emitSelectedTab, 'emit');

  //   component.selectTab(1);

  //   expect(component.selectedIndex).toBe(1);
  //   expect(component.activeTabIndex).toBe(1);

  //   expect(emitSelectedTabSpy).toHaveBeenCalledWith('Tab 2');

  //   expect(component.scrollTab).toBeTruthy(0);
  // });

  // it('should not scroll tab if scrollable is false or index is the last tab', () => {
  //   const tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
  //   component.tabs = tabs;
  //   component.scrollable = false;
  //   component.selectedIndex = 1;
  //   component.activeTabIndex = 1;

  //   const scrollTabSpy = spyOn(component, 'scrollTab');

  //   component.selectTab(2);

  //   expect(component.selectedIndex).toBe(2);
  //   expect(component.activeTabIndex).toBe(2);

  //   expect(component.emitSelectedTab.emit).toBeTruthy('Tab 3');

  //   expect(scrollTabSpy).not.toHaveBeenCalled();
  // });

  // it('should initialize component properties and subscribe to events', () => {
  //   const tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
  //   const events = of(1, 2, 3); 

  //   component.tabs = tabs;
  //   component.activeTabIndex = 1;
  //   component.events = events;

  //   const emitSelectedTabSpy = spyOn(component.emitSelectedTab, 'emit');
  //   const selectTabSpy = spyOn(component, 'selectTab');
  //   const changeTabSpy = spyOn(component, 'changeTab');
  //   const changeSftCampBtnSpy = spyOn(component, 'changeSftCampBtn');
  //   const changeSaveTabSpy = spyOn(component, 'changeSaveTab');

  //   component.ngOnInit();

  //   expect(emitSelectedTabSpy).toHaveBeenCalledWith('Tab 1');

  //   expect(component.selectedIndex).toBe(1);


  //   expect(selectTabSpy).toHaveBeenCalledWith(2);

  //   expect(component.abc).toBe('translateX(0px)');

  //   expect(changeTabSpy).toHaveBeenCalled();
  //   expect(changeSftCampBtnSpy).toHaveBeenCalled();
  //   expect(changeSaveTabSpy).toHaveBeenCalled();
  // });

  // it('should not subscribe to events if events is undefined', () => {
  //   const tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
  //   component.tabs = tabs;
  //   component.activeTabIndex = 0;
  //   component.events = undefined;
  //   const emitSelectedTabSpy = spyOn(component.emitSelectedTab, 'emit');
  //   component.ngOnInit();
  //   expect(emitSelectedTabSpy).toHaveBeenCalledWith('Tab 1');
  // });

  // it('should not scroll when atStart is true and x is negative', () => {
  //   component.atStart = true;
  //   component.atEnd = false;
  //   component.tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
  //   component.leftTabIdx = 1;
  //   component.abc = 'translateX(-270px)';
  //   component.scrollTab(-1);
  //   expect(component.leftTabIdx).toBe(1);
  //   expect(component.abc).toBe('translateX(-270px)');
  //   expect(component.atStart).toBe(true);
  //   expect(component.atEnd).toBe(false);
  // });
  
  // it('should not scroll when atEnd is true and x is positive', () => {
  //   component.atStart = false;
  //   component.atEnd = true;
  //   component.tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
  //   component.leftTabIdx = 1;
  //   component.abc = 'translateX(-270px)';
  //   component.scrollTab(1);
  //   expect(component.leftTabIdx).toBe(1);
  //   expect(component.abc).toBe('translateX(-270px)');
  //   expect(component.atStart).toBe(false);
  //   expect(component.atEnd).toBe(true);
  // });
  
  // it('should not scroll when tabs length is less than or equal to 3', () => {
  //   component.atStart = false;
  //   component.atEnd = false;
  //   component.tabs = ['Tab 1', 'Tab 2'];
  //   component.leftTabIdx = 1;
  //   component.abc = 'translateX(-270px)';
  //   component.scrollTab(1);
  //   expect(component.leftTabIdx).toBe(1);
  //   expect(component.abc).toBe('translateX(-270px)');
  //   expect(component.atStart).toBe(false);
  //   expect(component.atEnd).toBe(false);
  // });
  
  // it('should scroll when valid conditions are met', () => {
  //   component.atStart = false;
  //   component.atEnd = false;
  //   component.tabs = ['Tab 1', 'Tab 2', 'Tab 3', 'Tab 4', 'Tab 5'];
  //   component.leftTabIdx = 1;
  //   component.abc = 'translateX(-270px)';
  //   component.scrollTab(1);
  //   expect(component.leftTabIdx).toBe(2);
  //   expect(component.abc).toBe('translateX(-540px)');
  //   expect(component.atStart).toBe(false);
  //   expect(component.atEnd).toBe(true);
  // });

  // it('should update content options for selectedIndex = 0', () => {
  //   component.selectedIndex = 0;
  //   component.contentOptions = {};
  //   const tabValueEmitSpy = spyOn(component.tabValue, 'emit');
  //   component.changeTab();
  //   expect(component.contentOptions.createBtn).toBe('Next');
  //   expect(component.contentOptions.isDisabled).toBe(false);
  //   expect(tabValueEmitSpy).toHaveBeenCalledWith({ createBtn: 'Next', isDisabled: false });
  // });
  
  // it('should update content options for selectedIndex = 1', () => {
  //   component.selectedIndex = 1;
  //   component.contentOptions = {};
  //   const tabValueEmitSpy = spyOn(component.tabValue, 'emit');
  //   component.changeTab();
  //   expect(component.contentOptions.createBtn).toBe('Create New Group');
  //   expect(component.contentOptions.isDisabled).toBe(true);
  //   expect(tabValueEmitSpy).toHaveBeenCalledWith({ createBtn: 'Create New Group', isDisabled: true });
  // });
  
  // it('should update content options for selectedIndex = 0', () => {
  //   component.selectedIndex = 0;
  //   component.contentOptions = {};
  //   const tabSaveValueEmitSpy = spyOn(component.tabSaveValue, 'emit');
  //   component.changeSaveTab();
  //   expect(component.contentOptions.createBtn).toBe('Next');
  //   expect(component.contentOptions.isDisabled).toBe(false);
  //   expect(tabSaveValueEmitSpy).toHaveBeenCalledWith({ createBtn: 'Next', isDisabled: false });
  // });
  
  // it('should update content options for selectedIndex = 1', () => {
  //   component.selectedIndex = 1;
  //   component.contentOptions = {};
  //   const tabSaveValueEmitSpy = spyOn(component.tabSaveValue, 'emit');
  //   component.changeSaveTab();
  //   expect(component.contentOptions.createBtn).toBe('Save');
  //   expect(component.contentOptions.isDisabled).toBe(true);
  //   expect(tabSaveValueEmitSpy).toHaveBeenCalledWith({ createBtn: 'Save', isDisabled: true });
  // });

  // it('should update content options for selectedIndex = 0', () => {
  //   component.selectedIndex = 0;
  //   component.contentOptions = {};
  //   const tabsftCampValueEmitSpy = spyOn(component.tabsftCampValue, 'emit');
  //   component.changeSftCampBtn();
  //   expect(component.contentOptions.createBtn).toBe('Next');
  //   expect(component.contentOptions.isDisabled).toBe(false);
  //   expect(tabsftCampValueEmitSpy).toHaveBeenCalledWith({ createBtn: 'Next', isDisabled: false });
  // });
  
  // it('should update content options for selectedIndex = 1', () => {
  //   component.selectedIndex = 1;
  //   component.contentOptions = {};
  //   const tabsftCampValueEmitSpy = spyOn(component.tabsftCampValue, 'emit');
  //   component.changeSftCampBtn();
  //   expect(component.contentOptions.createBtn).toBe('Create Campaign');
  //   expect(component.contentOptions.isDisabled).toBe(true);
  //   expect(tabsftCampValueEmitSpy).toHaveBeenCalledWith({ createBtn: 'Create Campaign', isDisabled: true });
  // });
});
