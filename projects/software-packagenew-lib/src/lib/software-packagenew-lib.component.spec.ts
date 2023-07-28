import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftwarePackagenewLibComponent } from './software-packagenew-lib.component';

describe('SoftwarePackagenewLibComponent', () => {
  let component: SoftwarePackagenewLibComponent;
  let fixture: ComponentFixture<SoftwarePackagenewLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoftwarePackagenewLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwarePackagenewLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
