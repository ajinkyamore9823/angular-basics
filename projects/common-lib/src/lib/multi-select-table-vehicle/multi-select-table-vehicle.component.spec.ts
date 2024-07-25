import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultiSelectTableVehicleComponent } from './multi-select-table-vehicle.component';
import { TranslateModule } from '@ngx-translate/core';

describe('MultiSelectTableVehicleComponent', () => {
  let component: MultiSelectTableVehicleComponent;
  let fixture: ComponentFixture<MultiSelectTableVehicleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ TranslateModule.forRoot()],
      declarations: [ MultiSelectTableVehicleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MultiSelectTableVehicleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
