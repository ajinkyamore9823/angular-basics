import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TooltipModule } from '../kpit-tooltip/tooltip.module';
import { TooltipPosition } from '../kpit-tooltip/tooltip.enums';
import { TranslateModule } from '@ngx-translate/core';
import { NgIf } from '@angular/common';
import { AssetUrlPipeStandalone } from '../../Pipe/asset-url.pipe';
@Component({
  selector: 'app-kpit-card',
  standalone: true,
  imports: [RouterLink, TooltipModule, TranslateModule, NgIf, AssetUrlPipeStandalone],
  templateUrl: './kpit-card.component.html',
  styleUrls: ['./kpit-card.component.scss'],
})
export class KpitCardComponent {
  @Input() title: string;
  @Input() subTitle: string;
  @Input() icon: string;
  @Input() route: string;
  @Input() subTitleClass: string;
  @Input() activeCard: boolean;
  @Output() singleClick: EventEmitter<void> = new EventEmitter<void>();
  @Output() ctrlClick: EventEmitter<void> = new EventEmitter<void>();
  TooltipPosition: typeof TooltipPosition = TooltipPosition;
  /** This is single click emitter */
  onClick(): void {
    this.singleClick.emit();
  }
  /** This is Ctrl+Click or Cmd+Click emitter */
  onCtrlClick(): void {
    this.ctrlClick.emit();
  }
  /** This is click handler */
  click(event: MouseEvent) {
    if (event.ctrlKey || event.metaKey) {
      this.onCtrlClick();
    } else {
      this.onClick();
    }
  }
  /** This is truncateString */
  public truncateString(str: string, maxLength: number): string {
    if (str?.length > maxLength) {
      return str?.substring(0, maxLength) + '...';
    } else {
      return str;
    }
  }

  onFocus(event: FocusEvent) {
    const cards = Array.from(
      document.querySelectorAll('.cardbutton'),
    ) as HTMLElement[];
    cards.forEach((card) => card.classList.remove('keyboard-focused'));
    (event.target as HTMLElement).classList.add('keyboard-focused');
  }

  onKeyDown(event: KeyboardEvent) {
    const cards = Array.from(
      document.querySelectorAll('.cardbutton'),
    ) as HTMLElement[];
    const currentIndex = cards.findIndex(
      (card) => card === document.activeElement,
    );
    const rowMap: Map<number, HTMLElement[]> = new Map();
    cards.forEach((card) => {
      const top = card.offsetTop;
      if (!rowMap.has(top)) rowMap.set(top, []);
      rowMap.get(top)!.push(card);
    });
    const rows = Array.from(rowMap.values());
    const flatIndexToRowCol = (idx: number) => {
      let count = 0;
      for (let row = 0; row < rows.length; row++) {
        const cols = rows[row];
        for (let col = 0; col < cols.length; col++) {
          if (count === idx) return { row, col };
          count++;
        }
      }
      return null;
    };
    const rowColToFlatIndex = (row: number, col: number) => {
      let count = 0;
      for (let r = 0; r < rows.length; r++) {
        const cols = rows[r];
        for (let c = 0; c < cols.length; c++) {
          if (r === row && c === col) return count;
          count++;
        }
      }
      return -1;
    };
    const position = flatIndexToRowCol(currentIndex);
    if (!position) return;
    const setFocusClass = (idx: number) => {
      cards.forEach((card, i) => {
        if (i === idx) {
          card.classList.add('keyboard-focused');
        } else {
          card.classList.remove('keyboard-focused');
        }
      });
      cards[idx]?.focus();
    };
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.click(<any>{ ctrlKey: event.ctrlKey, metaKey: event.metaKey });
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % cards.length;
      setFocusClass(nextIndex);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + cards.length) % cards.length;
      setFocusClass(prevIndex);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      const { row, col } = position;
      const nextRow = row + 1 < rows.length ? row + 1 : 0;
      const nextCol = Math.min(col, rows[nextRow].length - 1);
      const nextIndex = rowColToFlatIndex(nextRow, nextCol);
      setFocusClass(nextIndex);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const { row, col } = position;
      const prevRow = row - 1 >= 0 ? row - 1 : rows.length - 1;
      const prevCol = Math.min(col, rows[prevRow].length - 1);
      const prevIndex = rowColToFlatIndex(prevRow, prevCol);
      setFocusClass(prevIndex);
    } else {
      setFocusClass(currentIndex);
    }
  }
}
