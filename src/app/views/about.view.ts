import { Component, inject } from '@angular/core';
import { LanguageService } from '../language.service';
import { Language, Skill } from '../models';
import { about, copy, profile } from '../profile';
import { skills } from '../skills';

@Component({ templateUrl: './about.html' })
export class AboutView {
  protected readonly lang = inject(LanguageService).language;
  protected readonly copy = copy;
  protected readonly about = about;
  protected readonly skills = skills;
  protected readonly portrait = profile.portrait;
  private readonly numberFormat = {
    en: new Intl.NumberFormat('en'),
    es: new Intl.NumberFormat('es-AR'),
  };

  protected skillDuration(skill: Skill, language: Language): string {
    const years = skill.months / 12;
    const unit = years === 1 && !skill.atLeast
      ? (language === 'en' ? 'year' : 'año')
      : (language === 'en' ? 'years' : 'años');
    return `${this.numberFormat[language].format(years)}${skill.atLeast ? '+' : ''} ${unit}`;
  }
}
