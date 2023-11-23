import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';
import { TabsContentAreaComponent } from './tabs-content-area.component';

describe('TabsContentAreaComponent', () => {
  let component: TabsContentAreaComponent;
  let fixture: ComponentFixture<TabsContentAreaComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({ getPersist: string => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [TabsContentAreaComponent],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(TabsContentAreaComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([]);
  });

  it(`breadHeight has default value`, () => {
    expect(component.breadHeight).toEqual(0);
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      component.ngOnInit();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
    });
  });

  it('should call afterTabSelected method from mainContentOptions with correct label', () => {
    // Arrange
    const label = 'Test Label';
    const spy = spyOn(component.mainContentOptions, 'afterTabSelected');
  
    // Act
    component.afterTabSelected(label);
  
    // Assert
    expect(spy).toHaveBeenCalledWith(label);
  });

  it('should call onEditClicked method from mainContentOptions', () => {
    // Arrange
    const spy = spyOn(component.mainContentOptions, 'onEditClicked');
  
    // Act
    component.onEditClicked();
  
    // Assert
    expect(spy).toHaveBeenCalled();
  });
  
  it('should call onCreateClicked method from mainContentOptions', () => {
    // Arrange
    const spy = spyOn(component.mainContentOptions, 'onCreateClicked');
  
    // Act
    component.onCreateClicked();
  
    // Assert
    expect(spy).toHaveBeenCalled();
  });

  it('should call onRefreshBtn method from mainContentOptions', () => {
    // Arrange
    const spy = spyOn(component.mainContentOptions, 'onRefreshBtn');
  
    // Act
    component.onRefreshBtn();
  
    // Assert
    expect(spy).toHaveBeenCalled();
  });

});
