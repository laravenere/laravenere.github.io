import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LanguageService } from '../language.service';
import { about, copy, profile } from '../profile';
import { Language } from '../models';
import { skills } from '../skills';

@Component({ imports: [NgTemplateOutlet], templateUrl: './about.html' })
export class AboutView {
  protected readonly lang = inject(LanguageService).language;
  protected readonly copy = copy;
  protected readonly about = about;
  protected readonly skills = skills;
  protected readonly portrait = profile.portrait;

  private readonly numberFormats = {
    en: new Intl.NumberFormat('en'),
    es: new Intl.NumberFormat('es-AR'),
  };

  protected duration(months: number, atLeast: boolean | undefined, language: Language): string {
    const years = months / 12;
    const singular = years === 1 && !atLeast;
    const unit = language === 'en' ? (singular ? 'year' : 'years') : (singular ? 'año' : 'años');
    return `${this.numberFormats[language].format(years)}${atLeast ? '+' : ''} ${unit}`;
  }
}
