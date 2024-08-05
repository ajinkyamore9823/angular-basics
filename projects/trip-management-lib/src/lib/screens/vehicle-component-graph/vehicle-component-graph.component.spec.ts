import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { VehicleComponentGraphComponent } from './vehicle-component-graph.component';

describe('VehicleComponentGraphComponent', () => {
  let component: VehicleComponentGraphComponent;
  let fixture: ComponentFixture<VehicleComponentGraphComponent>;

  const mockActivatedRoute = {
    queryParams: of({ info: JSON.stringify({ name: 'Test Component' }) })
  };

  const mockRouter = {
    navigate: jasmine.createSpy('navigate')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VehicleComponentGraphComponent],
      providers: [
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Router, useValue: mockRouter }
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VehicleComponentGraphComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize compGraphInfo and activeSlide from query params', () => {
    expect(component.compGraphInfo).toEqual({ name: 'Test Component' });
    expect(component.activeSlide).toBe('Test Component');
  });
});
