import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftwareVersionLibComponent } from './software-version-lib.component';

describe('SoftwareVersionLibComponent', () => {
  let component: SoftwareVersionLibComponent;
  let fixture: ComponentFixture<SoftwareVersionLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoftwareVersionLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareVersionLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
