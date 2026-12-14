import { Component, input } from '@angular/core';
import { Language, Resource } from './models';

@Component({
  selector: 'portfolio-resources',
  template: `
    @if (resources().length) {
      <ul class="resource-links" role="list">
        @for (resource of resources(); track resource.href) {
          <li>
            <a [href]="resource.href" [attr.download]="resource.download ? '' : null">
              {{ resource.label[language()] }} <span aria-hidden="true">{{ resource.download ? '↓' : '↗' }}</span>
            </a>
          </li>
        }
      </ul>
    }
  `,
})
export class ResourceLinksComponent {
  readonly resources = input.required<readonly Resource[]>();
  readonly language = input.required<Language>();
}
