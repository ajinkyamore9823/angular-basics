import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JsonRowComponent } from './json-row.component';

describe('JsonRowComponent', () => {
  let component: JsonRowComponent;
  let fixture: ComponentFixture<JsonRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ JsonRowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JsonRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
