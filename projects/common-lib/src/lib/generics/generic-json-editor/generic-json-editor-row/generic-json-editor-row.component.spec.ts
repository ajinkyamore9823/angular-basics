import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericJsonEditorRowComponent } from './generic-json-editor-row.component';

describe('GenericJsonEditorRowComponent', () => {
  let component: GenericJsonEditorRowComponent;
  let fixture: ComponentFixture<GenericJsonEditorRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GenericJsonEditorRowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenericJsonEditorRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
