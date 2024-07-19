import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';
import { CreationContentAreaComponent } from './creation-content-area.component';
import { TranslateModule } from '@ngx-translate/core';

describe('CreationContentAreaComponent', () => {
  let component: CreationContentAreaComponent;
  let fixture: ComponentFixture<CreationContentAreaComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({ getPersist: string => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CreationContentAreaComponent],
      imports:[TranslateModule.forRoot()],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(CreationContentAreaComponent);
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

    it('should set isDisabled to true and breadHeight from intercom service when createBtn is "Create New Group"', () => {
      // Arrange
      component.contentOptions.createBtn = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.CREATE_NEW_GROUP';
      spyOn(component.intercom, 'getPersist').and.returnValue(42);
  
      // Act
      component.ngOnInit();
  
      // Assert
      expect(component.isDisabled).toBe(true);
      expect(component.breadHeight).toBe(42);
    });
  
    it('should set isDisabled to true and breadHeight from intercom service when createBtn is "Upload"', () => {
      // Arrange
      component.contentOptions.createBtn = 'Upload';
      spyOn(component.intercom, 'getPersist').and.returnValue(42);
  
      // Act
      component.ngOnInit();
  
      // Assert
      expect(component.isDisabled).toBe(true);
      expect(component.breadHeight).toBe(42);
    });
  });

  it('should call the onCancelClicked method from contentOptions and remove item from localStorage', () => {
    // Arrange
    const contentOptions = {
      onCancleClicked: jasmine.createSpy('onCancleClicked'),
    };
    spyOn(localStorage, 'removeItem');

    // Act
    component.contentOptions = contentOptions;
    component.onCancleClicked();

    // Assert
    expect(contentOptions.onCancleClicked).toHaveBeenCalled();
    expect(localStorage.removeItem).toHaveBeenCalledWith('selectedPackageVersionId');
  });

  it('should call the onCreateClicked method from contentOptions', () => {
    // Arrange
    const contentOptions = {
      onCreateClicked: jasmine.createSpy('onCreateClicked'),
    };

    // Act
    component.contentOptions = contentOptions;
    component.onCreateClicked();

    // Assert
    expect(contentOptions.onCreateClicked).toHaveBeenCalled();
  });

});
