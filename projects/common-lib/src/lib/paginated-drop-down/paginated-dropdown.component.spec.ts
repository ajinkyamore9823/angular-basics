import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginatedDropdownComponent } from './paginated-dropdown.component';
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

describe('PaginatedDropdownComponent', () => {
  let component: PaginatedDropdownComponent;
  let fixture: ComponentFixture<PaginatedDropdownComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaginatedDropdownComponent ],
      imports: [BrowserAnimationsModule, SharedMaterialLibModule, MatSelectSearchModule, FormsModule, ReactiveFormsModule],
      providers: [BsModalService,
        { provide: PioneerFleetService, useClass: MockPioneerFleetSuccessService }]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginatedDropdownComponent);
    component = fixture.componentInstance;

    component.matSelectPanel = { scrollTop: 1000, scrollHeight: 1000, item: null, namedItem: null, length: null } as HTMLCollectionOf<Element>;
    component.matSelectPanel[0] = { scrollTop: 1000, scrollHeight: 1000, item: null, namedItem: null, length: null } as unknown as Element;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filterFleets', () => {
    spyOn(component.filteredItems, 'next');
    component.filterItems();
    expect(component.filteredItems.next).toHaveBeenCalled();
  });
});
