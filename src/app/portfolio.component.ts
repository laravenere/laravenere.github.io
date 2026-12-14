import { Component, inject } from '@angular/core';
import { isActive, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LanguageService } from './language.service';
import { Language } from './models';
import { copy, navigation, profile } from './profile';

@Component({
  selector: 'portfolio-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './portfolio.component.html',
})
export class PortfolioComponent {
  private readonly language = inject(LanguageService);
  protected readonly onHome = isActive('/', inject(Router), { paths: 'exact', queryParams: 'ignored' });
  protected readonly lang = this.language.language;
  protected readonly copy = copy;
  protected readonly profile = profile;
  protected readonly navigation = navigation;

  protected setLanguage(language: Language): void {
    this.language.setLanguage(language);
  }

  protected skipToMain(event: MouseEvent, main: HTMLElement): void {
    event.preventDefault();
    main.focus({ preventScroll: true });
  }
}
