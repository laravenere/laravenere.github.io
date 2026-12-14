import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';
import { Language } from './models';
import { copy } from './profile';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly current = signal<Language>(this.savedLanguage());
  readonly language = this.current.asReadonly();

  constructor() {
    effect(() => {
      const language = this.language();
      this.document.documentElement.lang = language;
      this.document.title = `Lara Venere | ${copy.role[language]}`;
    });
  }

  setLanguage(language: Language): void {
    this.current.set(language);
    try {
      this.document.defaultView?.localStorage.setItem('portfolio-language', language);
    } catch {
      // The language switch still works when browser storage is unavailable.
    }
  }

  private savedLanguage(): Language {
    try {
      return this.document.defaultView?.localStorage.getItem('portfolio-language') === 'es' ? 'es' : 'en';
    } catch {
      return 'en';
    }
  }
}
