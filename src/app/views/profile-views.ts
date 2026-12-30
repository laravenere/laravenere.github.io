import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { experience } from '../experience';
import { LanguageService } from '../language.service';
import { copy, degrees, languages, profile, training } from '../profile';
import { ResourceLinksComponent } from '../resource-links.component';

@Component({
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class HomeView {
  protected readonly lang = inject(LanguageService).language;
  protected readonly copy = copy;
  protected readonly technologies = ['Java', 'Spring Boot', 'SQL', '.NET', 'Azure'];
  protected readonly profile = profile;
}

@Component({
  imports: [RouterLink],
  templateUrl: './experience.html',
})
export class ExperienceView {
  protected readonly lang = inject(LanguageService).language;
  protected readonly copy = copy;
  protected readonly experience = experience;
}

@Component({
  imports: [ResourceLinksComponent],
  templateUrl: './education.html',
})
export class EducationView {
  protected readonly lang = inject(LanguageService).language;
  protected readonly copy = copy;
  protected readonly degrees = degrees;
  protected readonly educationGroups = [
    { title: copy.training, items: training },
    { title: copy.languages, items: languages },
  ];
}

@Component({ templateUrl: './contact.html' })
export class ContactView {
  private readonly document = inject(DOCUMENT);
  private readonly sanitizer = inject(DomSanitizer);
  // Only the bundled CV configured in the profile can be embedded here.
  protected readonly cvPreview = profile.cv && this.sanitizer.bypassSecurityTrustResourceUrl(profile.cv.href);
  protected readonly lang = inject(LanguageService).language;
  protected readonly copy = copy;
  protected readonly profile = profile;
  protected readonly emailStatus = signal<'copied' | 'copyFailed' | null>(null);

  protected async copyEmail(email: string): Promise<void> {
    const clipboard = this.document.defaultView?.navigator.clipboard;
    try {
      if (!clipboard) {
        this.emailStatus.set('copyFailed');
        return;
      }
      await clipboard.writeText(email);
      this.emailStatus.set('copied');
    } catch {
      this.emailStatus.set('copyFailed');
    }
  }
}
