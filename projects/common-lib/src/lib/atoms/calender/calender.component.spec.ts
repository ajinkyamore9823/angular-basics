import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';
import { FormsModule } from '@angular/forms';
import { CalenderComponent } from './calender.component';

describe('CalenderComponent', () => {
  let component: CalenderComponent;
  let fixture: ComponentFixture<CalenderComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({
      showToaster: (string, string1, eRROR) => ({})
    });
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CalenderComponent],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(CalenderComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`weekdayshort has default value`, () => {
    expect(component.weekdayshort).toEqual([]);
  });

  it(`daysInMonth has default value`, () => {
    expect(component.daysInMonth).toEqual([]);
  });

  it(`blanks has default value`, () => {
    expect(component.blanks).toEqual([]);
  });

  it(`totalSlots has default value`, () => {
    expect(component.totalSlots).toEqual([]);
  });

  it(`rows has default value`, () => {
    expect(component.rows).toEqual([]);
  });

  it(`cells has default value`, () => {
    expect(component.cells).toEqual([]);
  });

  it(`showMonthTable has default value`, () => {
    expect(component.showMonthTable).toEqual(false);
  });

  it(`showCal has default value`, () => {
    expect(component.showCal).toEqual(true);
  });

  it(`value has default value`, () => {
    expect(component.value).toEqual(false);
  });

  it(`viewOnly has default value`, () => {
    expect(component.viewOnly).toEqual(false);
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      spyOn(component, 'initCalender').and.callThrough();
      component.ngOnInit();
      expect(component.initCalender).toHaveBeenCalled();
    });
  });

  // describe('checkPrevDisable', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'clearDateTime').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.checkPrevDisable();
  //     expect(component.clearDateTime).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //   });
  // });

  // describe('afterDateSaved', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'checkValidTime').and.callThrough();
  //     component.afterDateSaved();
  //     expect(component.checkValidTime).toHaveBeenCalled();
  //   });
  // });
});
