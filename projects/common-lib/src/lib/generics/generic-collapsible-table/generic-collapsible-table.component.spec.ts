import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericCollapsibleTableComponent } from './generic-collapsible-table.component';

describe('GenericCollapsibleTableComponent', () => {
  let component: GenericCollapsibleTableComponent;
  let fixture: ComponentFixture<GenericCollapsibleTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GenericCollapsibleTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenericCollapsibleTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
