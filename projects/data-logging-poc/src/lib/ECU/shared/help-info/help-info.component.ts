import { Component, OnInit } from '@angular/core';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { ModalService } from '../../services/modal.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AssetUrlPipeStandalone } from '../../Pipe/asset-url.pipe';

@Component({
  selector: 'app-help-info',
  standalone: true,
  imports: [KpitButtonComponent, TranslateModule, CommonModule,],
  templateUrl: './help-info.component.html',
  styleUrls: ['./help-info.component.scss'],
})
export class HelpInfoComponent implements OnInit {
  sanitizedHtml: SafeHtml;
  loading: boolean = true;

  constructor(
    private modalService: ModalService,
    private translateService: TranslateService,
    private sanitizer: DomSanitizer,
    private http: HttpClient,
    private assetUrl: AssetUrlPipeStandalone,
  ) {}

  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.getHelpContent();
  }
  /**
   *
   * getTransformedUrl
   *  */
  getTransformedUrl(value: string): string {
    return this.assetUrl?.transform(value);
  }
  /**
   *
   * getHelpContent
   *  */
  getHelpContent = () => {
    const path = window.location.pathname.split('/').filter(Boolean);
    const url = this.getTransformedUrl(`/help-content/${[path[1]]}.html`);

    this.http?.get(url, { responseType: 'text' }).subscribe({
      next: (response) => {
        this.translateHtml(response);
      },
    });
  };
  /**
   *
   * closeModal
   *  */
  closeModal = () => {
    this.modalService.toggleHelpModal();
  };
  /**
   *
   * translateHtml
   *  */
  translateHtml(html: string) {
    const translationKeys = this.extractTranslationKeys(html);
    if (translationKeys.length === 0) {
      this.loading = false;
      this.sanitizedHtml = this.sanitizer?.bypassSecurityTrustHtml(html);
      return;
    }
    this.translateService?.get(translationKeys)?.subscribe((translations) => {
      let translatedHtml = html;
      for (const key of translationKeys) {
        const regex = new RegExp(
          `\\{\\{\\s*"${key}"\\s*\\|\\s*translate\\s*\\}\\}`,
          'g',
        );
        translatedHtml = translatedHtml?.replace(regex, translations[key]);
      }
      this.sanitizedHtml =
        this.sanitizer?.bypassSecurityTrustHtml(translatedHtml);
      this.loading = false;
    });
  }
  /**
   *
   * extractTranslationKeys
   *  */
  extractTranslationKeys(html: string): string[] {
    const regex = /\{\{\s*"(.*?)"\s*\|\s*translate\s*\}\}/g;
    const keys = [];
    let match;
    while ((match = regex?.exec(html)) !== null) {
      keys?.push(match[1]);
    }
    return keys;
  }
}
