import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { forkJoin, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private readonly availableLanguages = ['en', 'de'];
  public readonly languages = [
    {
      label: 'English',
      value: 'en',
    },

    {
      label: 'Dutch',
      value: 'de',
    },
  ];

  constructor(private translateService: TranslateService) {}

  /**
   *
   * initializeLanguageOptions
   *  */
  initializeLanguageOptions(): Observable<{ value: string; label: string }[]> {
    this.translateService.addLangs(this.availableLanguages);
    this.translateService.setDefaultLang('en');

    return forkJoin(
      this.availableLanguages.map((lang) =>
        this.translateService.get(lang.toUpperCase()),
      ),
    ).pipe(
      map((responses) =>
        responses.map((response, index) => ({
          value: this.availableLanguages[index],
          label: response.toUpperCase(),
        })),
      ),
    );
  }

  /** method to change language*/
  changeLanguage(language: string): void {
    this.translateService.use(language);
  }

  /** method to get current language*/
  getCurrentLanguage() {
    return this.translateService.currentLang;
  }

  /** method to get translated text*/
  getTranslatedText(key: string): Observable<string> {
    return this.translateService.get(key);
  }
}
