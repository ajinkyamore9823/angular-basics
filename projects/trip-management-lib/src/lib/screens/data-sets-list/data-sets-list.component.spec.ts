import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataSetsListComponent } from './data-sets-list.component';

describe('DataSetsListComponent', () => {
  let component: DataSetsListComponent;
  let fixture: ComponentFixture<DataSetsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DataSetsListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DataSetsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
