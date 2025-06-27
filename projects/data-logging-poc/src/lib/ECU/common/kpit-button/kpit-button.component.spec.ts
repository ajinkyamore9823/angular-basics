import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KpitButtonComponent } from './kpit-button.component';
import { TooltipModule } from '../kpit-tooltip/tooltip.module';
import { TranslateModule } from '@ngx-translate/core';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { AssetUrlPipe } from '../../../single-spa/asset-url.pipe';

describe('KpitButtonComponent', () => {
  let component: KpitButtonComponent;
  let fixture: ComponentFixture<KpitButtonComponent>;
  let assetUrl: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KpitButtonComponent, TooltipModule, TranslateModule.forRoot()],
      providers: [{ provide: AssetUrlPipe, useValue: assetUrl }],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KpitButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit button click event when clicked', () => {
    const buttonClickSpy = jest.spyOn(component.buttonClick, 'emit');
    const buttonElement: DebugElement = fixture.debugElement.query(
      By.css('button')
    );
    buttonElement.triggerEventHandler('click', null);
    expect(buttonClickSpy).toHaveBeenCalled();
  });

  it('should display button text correctly', () => {
    component.buttonText = 'Test Button';
    fixture.detectChanges();
    const buttonElement: HTMLElement | null =
      fixture.nativeElement.querySelector('button');
    expect(buttonElement?.textContent?.trim()).toEqual('Test Button');
  });

  it('should display icon if buttonIcon is true', () => {
    component.buttonIcon = true;
    component.icon = 'test-icon';
    fixture.detectChanges();
    const iconElement: HTMLElement = fixture.nativeElement.querySelector('i');
    expect(iconElement).toBeTruthy();
    expect(iconElement.getAttribute('class')).toContain('test-icon');
  });

  it('should display image icon if imgIcon is true', () => {
    component.imgIcon = true;
    component.icon = 'test-image.png';
    fixture.detectChanges();
    const imgElement: HTMLImageElement =
      fixture.nativeElement.querySelector('img');
    expect(imgElement).toBeTruthy();
    expect(imgElement.getAttribute('src')).toEqual('/assets/test-image.png');
  });
});
