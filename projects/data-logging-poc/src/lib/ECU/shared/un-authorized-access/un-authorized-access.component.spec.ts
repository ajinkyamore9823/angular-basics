import { TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { UnAuthorizedAccessComponent } from './un-authorized-access.component';

describe('UnAuthorizedAccessComponent', () => {
  let component: UnAuthorizedAccessComponent;
  let fixture: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        UnAuthorizedAccessComponent,
        KpitButtonComponent,
        TranslateModule.forRoot(),
      ],
      providers: [NgbActiveModal],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UnAuthorizedAccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title', () => {
    const titleElement = fixture.nativeElement.querySelector('#modal-title');
    expect(titleElement.textContent).toContain('unAuth.title');
  });

  it('should render message', () => {
    const messageElement = fixture.nativeElement.querySelector('.modal-body p');
    expect(messageElement.textContent).toContain('unAuth.msg');
  });

  it('should render button', () => {
    const buttonElement =
      fixture.nativeElement.querySelector('app-kpit-button');
    expect(buttonElement).toBeTruthy();
  });
  it('should call modal.close on button click', () => {
    const buttonElement =
      fixture.nativeElement.querySelector('app-kpit-button');
    const modalCloseSpy = jest.spyOn(component.modal, 'close');
    buttonElement.dispatchEvent(new Event('buttonClick'));
    fixture.detectChanges();
    expect(modalCloseSpy).toHaveBeenCalledTimes(1);
    expect(modalCloseSpy).toHaveBeenCalledWith(true);
  });
});
