import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericJsonEditorComponent } from './generic-json-editor.component';

describe('GenericJsonEditorComponent', () => {
  let component: GenericJsonEditorComponent;
  let fixture: ComponentFixture<GenericJsonEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GenericJsonEditorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenericJsonEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
