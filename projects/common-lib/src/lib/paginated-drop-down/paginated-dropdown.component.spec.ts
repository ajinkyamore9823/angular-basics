import { ComponentFixture, TestBed } from "@angular/core/testing";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { PaginatedDropdownComponent } from "./paginated-dropdown.component";

describe("PaginatedDropdownComponent", () => {
  let component: PaginatedDropdownComponent;
  let fixture: ComponentFixture<PaginatedDropdownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [PaginatedDropdownComponent]
    });
    fixture = TestBed.createComponent(PaginatedDropdownComponent);
    component = fixture.componentInstance;
  });

  it("can load instance", () => {
    expect(component).toBeTruthy();
  });

  it(`isLoadingDropdown has default value`, () => {
    expect(component.isLoadingDropdown).toEqual(true);
  });

  it(`openedOneTime has default value`, () => {
    expect(component.openedOneTime).toEqual(false);
  });

  it(`isFirstPage has default value`, () => {
    expect(component.isFirstPage).toEqual(true);
  });

  it(`listItems has default value`, () => {
    expect(component.listItems).toEqual([]);
  });

  it(`isFormField has default value`, () => {
    expect(component.isFormField).toEqual(false);
  });

  it(`isDisabled has default value`, () => {
    expect(component.isDisabled).toEqual(false);
  });

  // describe("ngOnInit", () => {
  //   it("makes expected calls", () => {
  //     spyOn(component, "onItemChange").and.callThrough();
  //     spyOn(component, "filterItems").and.callThrough();
  //     component.ngOnInit();
  //     expect(component.onItemChange).toHaveBeenCalled();
  //     expect(component.filterItems).toHaveBeenCalled();
  //   });
  // });

  // describe("parseResponse", () => {
  //   it("makes expected calls", () => {
  //     spyOn(component, "searchDropdown").and.callThrough();
  //     spyOn(component, "filterItems").and.callThrough();
  //     component.parseResponse();
  //     expect(component.searchDropdown).toHaveBeenCalled();
  //     expect(component.filterItems).toHaveBeenCalled();
  //   });
  // });
});
