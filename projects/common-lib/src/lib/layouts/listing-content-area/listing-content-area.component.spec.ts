import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListingContentAreaComponent } from './listing-content-area.component';

describe('ListingContentAreaComponent', () => {
  let component: ListingContentAreaComponent;
  let fixture: ComponentFixture<ListingContentAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListingContentAreaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListingContentAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
