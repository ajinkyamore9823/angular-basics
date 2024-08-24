import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonserviceService } from '../../services/commonservice.service';
import { SecondlevelviewComponent } from './secondlevelview.component';
import { Router } from '@angular/router';

describe('SecondlevelviewComponent', () => {
  let component: SecondlevelviewComponent;
  let fixture: ComponentFixture<SecondlevelviewComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCommonserviceService: jasmine.SpyObj<CommonserviceService>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockCommonserviceService = jasmine.createSpyObj('CommonserviceService', ['selectedRowData']);

    await TestBed.configureTestingModule({
      declarations: [ SecondlevelviewComponent ],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: CommonserviceService, useValue: mockCommonserviceService }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SecondlevelviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
