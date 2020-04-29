import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DefaultModalDirectiveComponent, DefaultModalSelectorComponent } from './default-modal-directive.component';
import { BsModalRef, BsModalService, ModalModule } from 'ngx-bootstrap/modal';
import { By, BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';


describe('DefaultModalDirectiveComponent', () => {
  let component: DefaultModalDirectiveComponent;
  let component1: DefaultModalSelectorComponent;
  let fixture: ComponentFixture<DefaultModalDirectiveComponent>;
  let fixture1: ComponentFixture<DefaultModalSelectorComponent>;
  let bsModalRef: BsModalRef;
  let bsModalService: BsModalService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ModalModule.forRoot(), FormsModule, BrowserModule],
      declarations: [DefaultModalDirectiveComponent, DefaultModalSelectorComponent],
      providers: [BsModalRef]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DefaultModalDirectiveComponent);
    component = fixture.componentInstance;
    bsModalRef = fixture.debugElement.injector.get(BsModalRef);
    bsModalService = fixture.debugElement.injector.get(BsModalService);
    fixture.detectChanges();

    fixture1 = TestBed.createComponent(DefaultModalSelectorComponent);
    component1 = fixture1.componentInstance;
    fixture1.detectChanges();

  });

  it('should create DefaultModalDirectiveComponent', () => {
    expect(component).toBeTruthy();
  });

  it('should create DefaultModalSelectorComponent', () => {

    expect(component1).toBeTruthy();
  });
  it('should define onButtonClickFunction', () => {
    expect(component.onButtonClick).toBeDefined();
  });
  it('should define closeModal function', () => {
    expect(component.closeModal).toBeDefined();
  });
  it('should define openModal function', () => {
    expect(component1.openModal).toBeDefined();
  });
  it('should define emitEvent function', () => {
    expect(component1.emitEvent).toBeDefined();
  });

  it('On button click onButtonClick function should be called', async () => {

    const onButtonClickMethod = spyOn(component, 'onButtonClick');

    component.type = 'alert';
    fixture.detectChanges();
    fixture.debugElement.query(By.css('#okButton')).triggerEventHandler('click', null);
    fixture.detectChanges();
    expect(onButtonClickMethod).toHaveBeenCalledWith('Ok Pressed');


  });
  it('should call closeModal function on onButtonFunction call', () => {
    const closeModalMethod = spyOn(component, 'closeModal');
    const emitEventSpy = spyOn(component1, 'emitEvent');

    component.objectOfView = component1;
    component.onButtonClick('Test');
    expect(closeModalMethod).toHaveBeenCalled();
    expect(emitEventSpy).toHaveBeenCalledWith('Test');

  });

  it('should call hide function of modal service on closeModal methood call', () => {
    const bsModalRefHide = spyOn(bsModalRef, 'hide');

    component.closeModal();
    expect(bsModalRefHide).toHaveBeenCalled();
  });

  it('should call method okButtonPressed when emitEvent method is called with parameter Ok Pressed', () => {

    const okButtonPressedSpy = spyOn(component1.okButtonPressed, 'emit');
    component1.emitEvent('Ok Pressed');
    expect(okButtonPressedSpy).toHaveBeenCalled();
  });
  it('should call method yesButtonPressed when emitEvent method is called with parameter Yes Pressed', () => {

    const yesButtonPressedSpy = spyOn(component1.yesButtonPressed, 'emit');
    component1.emitEvent('Yes Pressed');
    expect(yesButtonPressedSpy).toHaveBeenCalled();
  });
  it('should call method cancelButtonPressed when emitEvent method is called with parameter cancel Pressed', () => {

    const cancelButtonPressedSpy = spyOn(component1.cancelButtonPressed, 'emit');
    component1.emitEvent('Cancel Pressed');
    expect(cancelButtonPressedSpy).toHaveBeenCalled();
  });

  it('should initiate show method on calling openModal', async((done) => {

    const showModalServiceSpy = spyOn(bsModalService, 'show').and.returnValue(
      {

        content: { channelId: 123 },
        hide: null,
        setClass: null
      }
    );

    component1.openModal();
    fixture.whenStable().then(() => {
      expect(showModalServiceSpy).toHaveBeenCalled();
    });

  }));

  it('should not call openModal on first time call of ngOnChanges()', () => {
    component1.firstTimeCheck = true;
    const openModalSpy = spyOn(component1, 'openModal');
    component1.ngOnChanges();
    expect(openModalSpy).not.toHaveBeenCalled();
    expect(component1.firstTimeCheck).toBeFalsy();

  });

  it('should call openModal on second time call of ngOnChanges()', () => {
    component1.firstTimeCheck = false;
    const openModalSpy = spyOn(component1, 'openModal');
    component1.ngOnChanges();
    expect(openModalSpy).toHaveBeenCalled();
  });

});
