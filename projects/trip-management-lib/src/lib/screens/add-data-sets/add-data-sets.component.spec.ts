import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDataSetsComponent } from './add-data-sets.component';

describe('AddDataSetsComponent', () => {
  let component: AddDataSetsComponent;
  let fixture: ComponentFixture<AddDataSetsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddDataSetsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddDataSetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
