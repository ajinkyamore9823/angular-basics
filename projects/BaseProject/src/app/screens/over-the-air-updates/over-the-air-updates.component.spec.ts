import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OverTheAirUpdatesComponent } from './over-the-air-updates.component';

describe('OverTheAirUpdatesComponent', () => {
  let component: OverTheAirUpdatesComponent;
  let fixture: ComponentFixture<OverTheAirUpdatesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OverTheAirUpdatesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OverTheAirUpdatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
