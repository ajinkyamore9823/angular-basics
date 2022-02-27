import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabsContentAreaComponent } from './tabs-content-area.component';

describe('TabsContentAreaComponent', () => {
  let component: TabsContentAreaComponent;
  let fixture: ComponentFixture<TabsContentAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TabsContentAreaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TabsContentAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
