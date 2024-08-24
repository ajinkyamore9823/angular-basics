import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectedTableContentComponent } from './selected-table-content.component';
import { Router } from '@angular/router';
import { CommonserviceService } from '../../services/commonservice.service';

class RouterMock {
  navigate = jasmine.createSpy('navigate');
}

describe('SelectedTableContentComponent', () => {
  let component: SelectedTableContentComponent;
  let fixture: ComponentFixture<SelectedTableContentComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectedTableContentComponent ],
      providers: [
        { provide: Router, useClass: RouterMock }, 
        CommonserviceService, 
      ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectedTableContentComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
