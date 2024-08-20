import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitScreenComponent } from './unit-screen.component';

describe('UnitScreenComponent', () => {
  let component: UnitScreenComponent;
  let fixture: ComponentFixture<UnitScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnitScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UnitScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
