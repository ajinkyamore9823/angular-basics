import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KpitTooltipComponent } from './kpit-tooltip.component';
import { TooltipPosition, TooltipTheme } from './tooltip.enums';
import { By } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { AssetUrlPipe } from '../../../single-spa/asset-url.pipe';

describe('KpitTooltipComponent', () => {
  let component: KpitTooltipComponent;
  let fixture: ComponentFixture<KpitTooltipComponent>;
  let assetUrl: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KpitTooltipComponent, TranslateModule.forRoot()],
      providers: [{ provide: AssetUrlPipe, useValue: assetUrl }],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KpitTooltipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display tooltip when tooltipVisible is true', () => {
    component.tooltipVisible = true;
    fixture.detectChanges();
    const tooltipElement = fixture.debugElement.query(By.css('.tooltip'));
    expect(tooltipElement).toBeTruthy();
  });

  it('should not display tooltip when tooltipVisible is false', () => {
    component.tooltipVisible = false;
    fixture.detectChanges();
    const tooltipElement = fixture.debugElement.query(By.css('.tooltip'));
    expect(tooltipElement).toBeFalsy();
  });

  it('should set tooltip content correctly', () => {
    const testTooltip = 'Test Tooltip Content';
    component.tooltip = testTooltip;
    fixture.detectChanges();
    const tooltipElement = fixture.debugElement.query(By.css('.tooltip'));
    expect(tooltipElement.nativeElement.textContent.trim()).toEqual(
      testTooltip,
    );
  });

  it('should set tooltip position correctly', () => {
    const testPosition = TooltipPosition.RIGHT;
    component.position = testPosition;
    fixture.detectChanges();
    const tooltipElement = fixture.debugElement.query(By.css('.tooltip'));
    expect(
      tooltipElement.nativeElement.classList.contains(
        `tooltip--${testPosition}`,
      ),
    )?.toBeTruthy();
  });

  it('should set tooltip theme correctly', () => {
    const testTheme = TooltipTheme.DARK;
    component.theme = testTheme;
    fixture.detectChanges();
    const tooltipElement = fixture.debugElement.query(By.css('.tooltip'));
    expect(
      tooltipElement.nativeElement.classList.contains(`tooltip--${testTheme}`),
    )?.toBeTruthy();
  });

  it('should set tooltip visibility correctly', () => {
    component.visible = true;
    fixture.detectChanges();
    const tooltipElement = fixture.debugElement.query(By.css('.tooltip'));
    expect(
      tooltipElement.nativeElement.classList.contains('tooltip--visible'),
    ).toBeTruthy();
  });

  it('should set tooltip position left and top styles correctly', () => {
    const testLeft = 100;
    const testTop = 50;
    component.left = testLeft;
    component.top = testTop;
    fixture.detectChanges();
    const tooltipElement = fixture.debugElement.query(By.css('.tooltip'));
    expect(tooltipElement.nativeElement.style.left).toEqual(testLeft + 'px');
    expect(tooltipElement.nativeElement.style.top).toEqual(testTop + 'px');
  });
});
