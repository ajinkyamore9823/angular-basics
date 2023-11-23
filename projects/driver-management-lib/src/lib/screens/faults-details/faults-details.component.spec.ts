import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaultsDetailsComponent } from './faults-details.component';

describe('FaultsDetailsComponent', () => {
  let component: FaultsDetailsComponent;
  let fixture: ComponentFixture<FaultsDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FaultsDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FaultsDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
