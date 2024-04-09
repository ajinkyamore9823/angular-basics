import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectedTableContentComponent } from './selected-table-content.component';

describe('SelectedTableContentComponent', () => {
  let component: SelectedTableContentComponent;
  let fixture: ComponentFixture<SelectedTableContentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectedTableContentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectedTableContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
