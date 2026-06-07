import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  computed,
  HostListener,
  ElementRef,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';

interface SearchEntry {
  title: string;
  group: string;
  path: string;
  keywords?: string;
}

const INDEX: SearchEntry[] = [
  { title: 'Installation', group: 'Getting Started', path: '/docs/getting-started/installation', keywords: 'npm install setup cdk' },
  { title: 'Quick Start', group: 'Getting Started', path: '/docs/getting-started/quick-start', keywords: 'tutorial first example' },
  { title: 'Angular Integration', group: 'Getting Started', path: '/docs/getting-started/angular-integration', keywords: 'standalone signals ssr forms' },
  { title: 'Design Tokens', group: 'Foundations', path: '/docs/foundations/tokens', keywords: 'colors spacing radius typography css variables' },
  { title: 'Colors', group: 'Foundations', path: '/docs/foundations/colors', keywords: 'palette brand semantic swatch' },
  { title: 'Typography', group: 'Foundations', path: '/docs/foundations/typography', keywords: 'font scale text size inter' },
  { title: 'Theme Builder', group: 'Theming', path: '/docs/theming/builder', keywords: 'customize brand color dark mode export' },
  { title: 'Dark Mode', group: 'Theming', path: '/docs/theming/dark-mode', keywords: 'theme toggle light high contrast' },
  { title: 'Custom Themes', group: 'Theming', path: '/docs/theming/custom-themes', keywords: 'override tokens brand scoped' },
  { title: 'Accessibility', group: 'Guides', path: '/docs/guides/accessibility', keywords: 'a11y wcag keyboard aria screen reader' },
  { title: 'Best Practices', group: 'Guides', path: '/docs/guides/best-practices', keywords: 'tips conventions tokens' },
  { title: 'Forms', group: 'Guides', path: '/docs/guides/forms', keywords: 'reactive template ngmodel validation' },
  { title: 'Performance', group: 'Guides', path: '/docs/guides/performance', keywords: 'bundle lazy ssr tree shaking' },
  { title: 'Migration', group: 'Guides', path: '/docs/guides/migration', keywords: 'material upgrade adopt' },
  { title: 'Layout (Box, Flex, Stack, Grid)', group: 'Layout', path: '/docs/components/layout', keywords: 'container flexbox grid stack box' },
  { title: 'Typography (Text, Heading, Link, List)', group: 'Typography', path: '/docs/components/typography', keywords: 'text heading link code kbd em mark highlight blockquote list prose font' },
  { title: 'Button', group: 'Forms', path: '/docs/components/button', keywords: 'cta action variant loading' },
  { title: 'Input', group: 'Forms', path: '/docs/components/input', keywords: 'text field form textarea' },
  { title: 'Select', group: 'Forms', path: '/docs/components/select', keywords: 'dropdown option native form' },
  { title: 'Checkbox', group: 'Forms', path: '/docs/components/checkbox', keywords: 'toggle boolean form' },
  { title: 'Switch', group: 'Forms', path: '/docs/components/switch', keywords: 'toggle on off setting' },
  { title: 'Radio', group: 'Forms', path: '/docs/components/radio', keywords: 'option group choice form' },
  { title: 'Card', group: 'Data Display', path: '/docs/components/card', keywords: 'surface container panel' },
  { title: 'Badge', group: 'Data Display', path: '/docs/components/badge', keywords: 'tag label status' },
  { title: 'Avatar', group: 'Data Display', path: '/docs/components/avatar', keywords: 'user image initials' },
  { title: 'Accordion', group: 'Data Display', path: '/docs/components/accordion', keywords: 'collapse disclosure faq' },
  { title: 'Table', group: 'Data Display', path: '/docs/components/table', keywords: 'grid rows data striped' },
  { title: 'Tabs', group: 'Navigation', path: '/docs/components/tabs', keywords: 'tabpanel switch views' },
  { title: 'Breadcrumb', group: 'Navigation', path: '/docs/components/breadcrumb', keywords: 'trail hierarchy path' },
  { title: 'Menu', group: 'Navigation', path: '/docs/components/menu', keywords: 'dropdown actions context' },
  { title: 'Alert', group: 'Feedback', path: '/docs/components/alert', keywords: 'message notice status banner' },
  { title: 'Spinner', group: 'Feedback', path: '/docs/components/spinner', keywords: 'loading progress busy' },
  { title: 'Progress', group: 'Feedback', path: '/docs/components/progress', keywords: 'bar percent loading' },
  { title: 'Toast', group: 'Feedback', path: '/docs/components/toast', keywords: 'notification snackbar message' },
  { title: 'Tooltip', group: 'Overlay', path: '/docs/components/tooltip', keywords: 'hint hover popup' },
  { title: 'Popover', group: 'Overlay', path: '/docs/components/popover', keywords: 'floating panel click' },
  { title: 'Dialog', group: 'Overlay', path: '/docs/components/dialog', keywords: 'modal confirm overlay' },
  { title: 'Drawer', group: 'Overlay', path: '/docs/components/drawer', keywords: 'sidebar panel slide sheet' },
];

@Component({
  selector: 'app-search',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" class="search-trigger" (click)="openPalette()" aria-label="Search documentation">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
      <span class="search-trigger__label">Search</span>
      <kbd>⌘K</kbd>
    </button>

    @if (open()) {
      <div class="search-backdrop" (click)="close()">
        <div class="search-panel" role="dialog" aria-modal="true" aria-label="Search documentation" (click)="$event.stopPropagation()">
          <div class="search-input">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
            <input
              #box
              type="text"
              placeholder="Search components, foundations…"
              [value]="query()"
              (input)="onInput($any($event.target).value)"
              (keydown)="onKey($event)"
              aria-label="Search query"
            />
            <kbd>Esc</kbd>
          </div>
          <ul class="search-results" role="listbox">
            @for (r of results(); track r.path; let i = $index) {
              <li
                role="option"
                [attr.aria-selected]="i === active()"
                [class.is-active]="i === active()"
                (mouseenter)="active.set(i)"
                (click)="go(r)"
              >
                <span class="search-results__title">@for (seg of segments(r.title); track $index) {@if (seg.m) {<mark>{{ seg.t }}</mark>} @else {{{ seg.t }}}}</span>
                <span class="search-results__group">{{ r.group }}</span>
              </li>
            } @empty {
              <li class="search-results__empty">No results for "{{ query() }}"</li>
            }
          </ul>
        </div>
      </div>
    }
  `,
  styleUrl: './search.scss',
})
export class Search {
  private readonly router = inject(Router);
  private readonly box = viewChild<ElementRef<HTMLInputElement>>('box');

  protected readonly open = signal(false);
  protected readonly query = signal('');
  protected readonly active = signal(0);

  protected readonly results = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return INDEX;
    return INDEX.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.group.toLowerCase().includes(q) ||
        e.keywords?.includes(q),
    );
  });

  @HostListener('document:keydown', ['$event'])
  onGlobalKey(e: KeyboardEvent): void {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.open() ? this.close() : this.openPalette();
    }
  }

  openPalette(): void {
    this.open.set(true);
    this.query.set('');
    this.active.set(0);
    setTimeout(() => this.box()?.nativeElement.focus(), 0);
  }

  close(): void {
    this.open.set(false);
  }

  onInput(value: string): void {
    this.query.set(value);
    this.active.set(0);
  }

  onKey(e: KeyboardEvent): void {
    const max = this.results().length - 1;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        this.active.set(Math.min(max, this.active() + 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.active.set(Math.max(0, this.active() - 1));
        break;
      case 'Enter': {
        e.preventDefault();
        const sel = this.results()[this.active()];
        if (sel) this.go(sel);
        break;
      }
      case 'Escape':
        e.preventDefault();
        this.close();
        break;
    }
  }

  protected segments(text: string): { t: string; m: boolean }[] {
    const q = this.query().trim();
    if (!q) return [{ t: text, m: false }];
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx < 0) return [{ t: text, m: false }];
    return [
      { t: text.slice(0, idx), m: false },
      { t: text.slice(idx, idx + q.length), m: true },
      { t: text.slice(idx + q.length), m: false },
    ];
  }

  go(entry: SearchEntry): void {
    this.router.navigateByUrl(entry.path);
    this.close();
  }
}
