import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftwareComponentListComponent } from './software-component-list.component';

describe('SoftwareComponentListComponent', () => {
  let component: SoftwareComponentListComponent;
  let fixture: ComponentFixture<SoftwareComponentListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoftwareComponentListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareComponentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
