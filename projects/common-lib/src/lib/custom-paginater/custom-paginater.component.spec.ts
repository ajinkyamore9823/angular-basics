import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomPaginaterComponent } from './custom-paginater.component';

describe('CustomPaginaterComponent', () => {
  let component: CustomPaginaterComponent;
  let fixture: ComponentFixture<CustomPaginaterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CustomPaginaterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomPaginaterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
