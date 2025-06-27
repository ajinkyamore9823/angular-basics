import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SessionTimeoutModalComponent } from './session-timeout-modal.component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { CommonService } from '../../services/common.service';

describe('SessionTimeoutModalComponent', () => {
  let component: SessionTimeoutModalComponent;
  let fixture: ComponentFixture<SessionTimeoutModalComponent>;
  let activeModal: NgbActiveModal;
  let commonService: CommonService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SessionTimeoutModalComponent,KpitButtonComponent],
      providers: [
        { provide: NgbActiveModal, useValue: { dismiss: jest.fn(), close: jest.fn() } },
        { provide: CommonService, useValue: { navToLogout: jest.fn() } },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SessionTimeoutModalComponent);
    component = fixture.componentInstance;
    activeModal = TestBed.inject(NgbActiveModal);
    commonService = TestBed.inject(CommonService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update displayTime when countdown changes', () => {
    component.countdown = 120; // 2 minutes in seconds
    component.updateDisplayTime();
    expect(component.displayTime).toBe('02:00');
  });

  it('should pad numbers less than 10 with a leading zero', () => {
    expect(component.pad(5)).toBe('05');
    expect(component.pad(10)).toBe('10');
  });

  it('should decrement countdown every second', () => {
    jest.useFakeTimers();
    component.ngOnInit();
    expect(component.countdown).toBe(300);
    jest.advanceTimersByTime(1000);
    expect(component.countdown).toBe(299);
  });

  it('should dismiss modal when countdown reaches 0', () => {
    jest.useFakeTimers();
    component.ngOnInit();
    jest.advanceTimersByTime(300000); // 5 minutes
    expect(activeModal.dismiss).toHaveBeenCalledTimes(1);
    expect(activeModal.dismiss).toHaveBeenCalledWith('timeout');
  });

  it('should clear interval when component is destroyed', () => {
    component.ngOnInit();
    const clearIntervalSpy = jest.spyOn(window, 'clearInterval');
    component.ngOnDestroy();
    expect(clearIntervalSpy).toHaveBeenCalledTimes(1);
  });

  it('should close modal when continue is called', () => {
    component.continue();
    expect(activeModal.close).toHaveBeenCalledTimes(1);
    expect(activeModal.close).toHaveBeenCalledWith('continue');
  });

  it('should logout when logout is called', () => {
    const localStorageClearSpy = jest.fn();
    Object.defineProperty(window, 'localStorage', {
      value: {
        clear: localStorageClearSpy,
      },
      writable: true,
    });
    const navToLogoutSpy = jest.spyOn(commonService, 'navToLogout');
    component.logout();
    expect(localStorageClearSpy).toHaveBeenCalledTimes(1);
    expect(navToLogoutSpy).toHaveBeenCalledTimes(1);
  });
});