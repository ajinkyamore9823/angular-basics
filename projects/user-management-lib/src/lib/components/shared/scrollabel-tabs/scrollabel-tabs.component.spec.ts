import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScrollabelTabsComponent } from './scrollabel-tabs.component';

describe('ScrollabelTabsComponent', () => {
  let component: ScrollabelTabsComponent;
  let fixture: ComponentFixture<ScrollabelTabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScrollabelTabsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScrollabelTabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
