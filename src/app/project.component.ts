import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language, localize as l, Project } from './models';
import { copy } from './profile';
import { ProjectEngineeringComponent } from './project-engineering.component';
import { TreatmentTrackerDetailComponent } from './treatment-tracker-detail.component';
import { HuffmanDetailComponent } from './huffman-detail.component';
import { ChatbotDetailComponent } from './chatbot-detail.component';
import { MipsDetailComponent } from './mips-detail.component';
import { AllocationDetailComponent } from './allocation-detail.component';
import { SpellCheckerDetailComponent } from './spell-checker-detail.component';
import { CompilerDetailComponent } from './compiler-detail.component';
import { EcommerceDetailComponent } from './ecommerce-detail.component';
import { SentimentDetailComponent } from './sentiment-detail.component';
import { ThesisDetailComponent } from './thesis-detail.component';
import { ResourceLinksComponent } from './resource-links.component';

@Component({
  selector: 'portfolio-project',
  imports: [RouterLink, ResourceLinksComponent, ProjectEngineeringComponent, ThesisDetailComponent, SentimentDetailComponent, EcommerceDetailComponent, CompilerDetailComponent, SpellCheckerDetailComponent, AllocationDetailComponent, MipsDetailComponent, ChatbotDetailComponent, HuffmanDetailComponent, TreatmentTrackerDetailComponent],
  styles: `
    .thesis-heading h1 { font-size: clamp(1.65rem, 4vw, 2.6rem); }
    .thesis-institution { margin-top: .35rem; color: var(--muted); font-size: .9rem; }
  `,
  template: `
    @let item = project();
    @let lang = language();
    <article aria-labelledby="project-title">
      <header class="project-heading" [class.thesis-heading]="item.thesisDetail">
        <p class="eyebrow">{{ item.category[lang] }} @if (item.status) { · {{ item.status[lang] }} }</p>
        <h1 id="project-title">{{ item.title[lang] }}</h1>
        @if (item.originalTitle && item.originalTitle !== item.title[lang]) {
          <p lang="es" class="original-title">{{ item.originalTitle }}</p>
        }
        @if (item.thesisDetail; as thesis) {
          <p class="thesis-institution">{{ thesis.institution }}</p>
        } @else if (!item.sentimentStudy && !item.ecommerceDetail) {
          <p class="project-summary">{{ item.summary[lang] }}</p>
        }
        @if (item.id !== 'leukemia-treatment-tracker' && item.topics; as topics) {
          <ul class="topics" role="list">
            @for (topic of topics; track $index) {
              <li>{{ typeof topic === 'string' ? topic : topic[lang] }}</li>
            }
          </ul>
        }
      </header>

      @if (item.thesisDetail; as thesis) {
        <portfolio-thesis-detail [project]="item" [details]="thesis" [language]="lang" />
      } @else if (item.sentimentStudy; as study) {
        <portfolio-sentiment-detail [study]="study" [summary]="item.summary" [language]="lang" />
      } @else if (item.ecommerceDetail; as ecommerce) {
        <portfolio-ecommerce-detail [details]="ecommerce" [summary]="item.summary" [language]="lang" />
      } @else if (item.compilerDetail; as compiler) {
        <portfolio-compiler-detail [overview]="compiler" [language]="lang" />
      } @else if (item.spellCheckerDetail; as spellChecker) {
        <portfolio-spell-checker-detail [overview]="spellChecker" [language]="lang" />
      } @else if (item.allocationStudy; as allocation) {
        <portfolio-allocation-detail [study]="allocation" [language]="lang" />
      } @else if (item.mipsDetail; as mips) {
        <portfolio-mips-detail [overview]="mips" [language]="lang" />
      } @else if (item.chatbotDetail; as chatbot) {
        <portfolio-chatbot-detail [overview]="chatbot" [language]="lang" />
      } @else if (item.huffmanDetail; as huffman) {
        <portfolio-huffman-detail [overview]="huffman" [language]="lang" />
      } @else if (item.id === 'leukemia-treatment-tracker') {
        <portfolio-treatment-tracker-detail [language]="lang" [screenshots]="item.screenshots ?? []"
          [stack]="item.topics ?? []" />
      } @else {
        @if (item.engineering; as engineering) {
          <portfolio-project-engineering [overview]="engineering" [language]="lang" />
        }

        @if (item.related; as related) {
          <section class="detail-section" aria-labelledby="related-project">
            <h2 id="related-project"><a class="project-title-link" [routerLink]="['/projects', related.id]">{{ related.title[lang] }}</a></h2>
            <p class="project-summary">{{ related.description[lang] }}</p>
          </section>
        }

        @if (item.image; as image) {
          <img class="project-cover" [src]="image.src" [alt]="image.alt[lang]" [width]="image.width" [height]="image.height">
        }

        @if (item.problem || item.approach) {
          <dl class="project-details">
            @if (item.problem) { <dt>{{ copy.problem[lang] }}</dt><dd>{{ item.problem[lang] }}</dd> }
            @if (item.approach) { <dt>{{ copy.approach[lang] }}</dt><dd>{{ item.approach[lang] }}</dd> }
          </dl>
        }
        @if (item.capabilities?.length) {
          <section class="detail-section" aria-labelledby="capabilities-title">
            <h2 id="capabilities-title">{{ capabilities[lang] }}</h2>
            <ul class="bullets">
              @for (capability of item.capabilities; track $index) { <li>{{ capability[lang] }}</li> }
            </ul>
          </section>
        }
        @if (item.screenshots?.length) {
          <section class="detail-section" aria-labelledby="gallery-title">
            <h2 id="gallery-title">{{ gallery[lang] }}</h2>
            <div class="gallery">
              @for (screenshot of item.screenshots; track screenshot.src) {
                <figure>
                  <img [src]="screenshot.src" [alt]="screenshot.alt[lang]"
                    [width]="screenshot.width" [height]="screenshot.height" loading="lazy">
                  @if (screenshot.caption) { <figcaption>{{ screenshot.caption[lang] }}</figcaption> }
                </figure>
              }
            </div>
          </section>
        }
        @if (item.resources?.length) {
          <section class="detail-section" aria-labelledby="resources-title">
            <h2 id="resources-title">{{ resources[lang] }}</h2>
            <portfolio-resources [resources]="item.resources" [language]="lang" />
          </section>
        }
      }
    </article>
  `,
})
export class ProjectComponent {
  readonly project = input.required<Project>();
  readonly language = input.required<Language>();
  protected readonly copy = copy;
  protected readonly capabilities = l('Capabilities', 'Funcionalidades');
  protected readonly gallery = l('Screenshots', 'Capturas');
  protected readonly resources = l('Project resources', 'Recursos del proyecto');
}
