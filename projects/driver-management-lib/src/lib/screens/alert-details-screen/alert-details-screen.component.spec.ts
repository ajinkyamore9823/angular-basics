import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertDetailsScreenComponent } from './alert-details-screen.component';

describe('AlertDetailsScreenComponent', () => {
  let component: AlertDetailsScreenComponent;
  let fixture: ComponentFixture<AlertDetailsScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AlertDetailsScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AlertDetailsScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});
