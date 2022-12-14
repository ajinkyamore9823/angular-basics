import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditableParameterComponent } from './editable-parameter.component';

describe('EditableParameterComponent', () => {
  let component: EditableParameterComponent;
  let fixture: ComponentFixture<EditableParameterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditableParameterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditableParameterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
