import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsStatusComponent } from './eps-status.component';
import { EpsDataService } from '../../service/eps-data.service';
import { HttpClientModule } from '@angular/common/http';

describe('EpsStatusComponent', () => {
  let component: EpsStatusComponent;
  let fixture: ComponentFixture<EpsStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsStatusComponent ],
      providers: [EpsDataService],
      imports:[HttpClientModule]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
