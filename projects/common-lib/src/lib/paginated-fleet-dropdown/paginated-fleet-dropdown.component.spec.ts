import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginatedFleetDropdownComponent } from './paginated-fleet-dropdown.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsModalService } from 'ngx-bootstrap';
import { MatSelectSearchModule } from './mat-select-search/mat-select-search.module';
import { PioneerFleetService } from 'api-lib';
import { of } from 'rxjs';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

const fleetOperatorList = {
  totalItems: 181, items: [{
    id: '0066292b-85cd-4689-8042-a4ce93810a4c',
    companyName: 'ioejJLtCfnGa', customerNumber: null, headOfficeTelephoneNumber: null,
    headOfficeAddress: {
      street: 'YFChBUxWstreet', houseNumber: '01',
      zipCode: '3a4226', city: 'giZGlqyQGFmN', country: 'GY'
    }
  }]
};

class MockPioneerFleetSuccessService {
  pioneerGetFleetOperator() {
    return of(fleetOperatorList);
  }
}

describe('PaginatedFleetDropdownComponent', () => {
  let component: PaginatedFleetDropdownComponent;
  let fixture: ComponentFixture<PaginatedFleetDropdownComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaginatedFleetDropdownComponent ],
      imports: [BrowserAnimationsModule, SharedMaterialLibModule, MatSelectSearchModule, FormsModule, ReactiveFormsModule],
      providers: [BsModalService,
        { provide: PioneerFleetService, useClass: MockPioneerFleetSuccessService }]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginatedFleetDropdownComponent);
    component = fixture.componentInstance;

    component.matSelectPanel = { scrollTop: 1000, scrollHeight: 1000, item: null, namedItem: null, length: null } as HTMLCollectionOf<Element>;
    component.matSelectPanel[0] = { scrollTop: 1000, scrollHeight: 1000, item: null, namedItem: null, length: null } as unknown as Element;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should getFleetList on scroll', () => {
    component.fleetList = [];
    component.isLoadingDropdown = false;
    spyOn(component, 'getFleetList');
    component.scroll(null);
    expect(component.getFleetList).toHaveBeenCalled();
  });

  it('should filterFleets', () => {
    spyOn(component.filteredFleets, 'next');
    component.filterFleets();
    expect(component.filteredFleets.next).toHaveBeenCalled();
  });
});
