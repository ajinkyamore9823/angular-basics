import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftwareConfigTableDetailsComponent } from './software-config-table-details.component';

describe('SoftwareConfigTableDetailsComponent', () => {
  let component: SoftwareConfigTableDetailsComponent;
  let fixture: ComponentFixture<SoftwareConfigTableDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoftwareConfigTableDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareConfigTableDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
