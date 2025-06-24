import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SessionExpireModalComponent } from './session-expire-modal.component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonService } from '../../services/common.service';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';

describe('SessionExpireModalComponent', () => {
  let component: SessionExpireModalComponent;
  let fixture: ComponentFixture<SessionExpireModalComponent>;
  let activeModal: NgbActiveModal;
  let commonService: CommonService;

  beforeEach(async () => {
    activeModal = { close: jest.fn(), dismiss: jest.fn() } as any;
    await TestBed.configureTestingModule({
      imports: [SessionExpireModalComponent, KpitButtonComponent],
      providers: [
        { provide: NgbActiveModal, useValue: activeModal },
        { provide: CommonService, useValue: { navToLogout: jest.fn() } },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SessionExpireModalComponent);
    component = fixture.componentInstance;
    activeModal = TestBed.inject(NgbActiveModal);
    commonService = TestBed.inject(CommonService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call logout when logout method is called', () => {
    const localStorageClearSpy = jest
      .spyOn(Storage.prototype, 'clear')
      .mockImplementation(() => {});
    const navToLogoutSpy = jest.spyOn(commonService, 'navToLogout');
    component.logout();
    expect(localStorageClearSpy).toHaveBeenCalledTimes(1);
    expect(navToLogoutSpy).toHaveBeenCalledTimes(1);
  });

  it('should call navToLogout when logout method is called', () => {
    const navToLogoutSpy = jest.spyOn(commonService, 'navToLogout');
    component.logout();
    expect(navToLogoutSpy).toHaveBeenCalledTimes(1);
  });

  it('should not throw error when logout method is called', () => {
    expect(() => component.logout()).not.toThrow();
  });
});
