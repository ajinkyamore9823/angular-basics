import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataTableLibComponent } from './data-table.component';

describe('DataTableLibComponent', () => {
  let component: DataTableLibComponent;
  let fixture: ComponentFixture<DataTableLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DataTableLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DataTableLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
