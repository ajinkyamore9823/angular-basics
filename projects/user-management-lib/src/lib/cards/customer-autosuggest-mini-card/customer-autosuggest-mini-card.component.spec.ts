import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerAutosuggestMiniCardComponent } from './customer-autosuggest-mini-card.component';

describe('CustomerAutosuggestMiniCardComponent', () => {
  let component: CustomerAutosuggestMiniCardComponent;
  let fixture: ComponentFixture<CustomerAutosuggestMiniCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerAutosuggestMiniCardComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerAutosuggestMiniCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
