import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NestedTabTableComponent } from './nested-tab-table.component';

describe('NestedTabTableComponent', () => {
  let component: NestedTabTableComponent;
  let fixture: ComponentFixture<NestedTabTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NestedTabTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NestedTabTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
