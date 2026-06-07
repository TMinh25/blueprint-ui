import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  ElementRef,
  viewChild,
  afterNextRender,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

interface NavLink {
  label: string;
  path?: string; // when omitted → not yet implemented
}
interface NavGroup {
  title: string;
  links: NavLink[];
}
interface TocItem {
  id: string;
  text: string;
  level: number;
}

function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

@Component({
  selector: 'app-docs-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './docs-layout.html',
  styleUrl: './docs-layout.scss',
})
export class DocsLayout {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  protected readonly content = viewChild<ElementRef<HTMLElement>>('content');
  protected readonly toc = signal<TocItem[]>([]);

  constructor() {
    afterNextRender(() => this.buildToc());
    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => setTimeout(() => this.buildToc(), 60));
  }

  protected buildToc(): void {
    const root = this.content()?.nativeElement;
    if (!root) return;
    const heads = Array.from(root.querySelectorAll<HTMLElement>('h2, h3'));
    const items = heads.map((h) => {
      if (!h.id) h.id = slug(h.textContent ?? '');
      return { id: h.id, text: (h.textContent ?? '').trim(), level: h.tagName === 'H3' ? 3 : 2 };
    });
    this.toc.set(items);
  }

  protected scrollTo(id: string): void {
    this.document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  protected readonly nav: NavGroup[] = [
    {
      title: 'Getting Started',
      links: [
        { label: 'Installation', path: '/docs/getting-started/installation' },
        { label: 'Quick Start', path: '/docs/getting-started/quick-start' },
        { label: 'Angular Integration', path: '/docs/getting-started/angular-integration' },
      ],
    },
    {
      title: 'Foundations',
      links: [
        { label: 'Design Tokens', path: '/docs/foundations/tokens' },
        { label: 'Colors', path: '/docs/foundations/colors' },
        { label: 'Typography', path: '/docs/foundations/typography' },
      ],
    },
    {
      title: 'Layout',
      links: [{ label: 'Box, Flex, Stack, Grid', path: '/docs/components/layout' }],
    },
    {
      title: 'Typography',
      links: [{ label: 'Text, Heading, Link, List', path: '/docs/components/typography' }],
    },
    {
      title: 'Forms',
      links: [
        { label: 'Button', path: '/docs/components/button' },
        { label: 'Input', path: '/docs/components/input' },
        { label: 'Select', path: '/docs/components/select' },
        { label: 'Checkbox', path: '/docs/components/checkbox' },
        { label: 'Switch', path: '/docs/components/switch' },
        { label: 'Radio', path: '/docs/components/radio' },
      ],
    },
    {
      title: 'Data Display',
      links: [
        { label: 'Card', path: '/docs/components/card' },
        { label: 'Badge', path: '/docs/components/badge' },
        { label: 'Avatar', path: '/docs/components/avatar' },
        { label: 'Accordion', path: '/docs/components/accordion' },
        { label: 'Table', path: '/docs/components/table' },
      ],
    },
    {
      title: 'Navigation',
      links: [
        { label: 'Tabs', path: '/docs/components/tabs' },
        { label: 'Breadcrumb', path: '/docs/components/breadcrumb' },
        { label: 'Menu', path: '/docs/components/menu' },
      ],
    },
    {
      title: 'Feedback',
      links: [
        { label: 'Alert', path: '/docs/components/alert' },
        { label: 'Spinner', path: '/docs/components/spinner' },
        { label: 'Progress', path: '/docs/components/progress' },
        { label: 'Toast', path: '/docs/components/toast' },
      ],
    },
    {
      title: 'Overlay',
      links: [
        { label: 'Tooltip', path: '/docs/components/tooltip' },
        { label: 'Popover', path: '/docs/components/popover' },
        { label: 'Dialog', path: '/docs/components/dialog' },
        { label: 'Drawer', path: '/docs/components/drawer' },
      ],
    },
    {
      title: 'Theming',
      links: [
        { label: 'Theme Builder', path: '/docs/theming/builder' },
        { label: 'Dark Mode', path: '/docs/theming/dark-mode' },
        { label: 'Custom Themes', path: '/docs/theming/custom-themes' },
      ],
    },
    {
      title: 'Guides',
      links: [
        { label: 'Accessibility', path: '/docs/guides/accessibility' },
        { label: 'Best Practices', path: '/docs/guides/best-practices' },
        { label: 'Forms', path: '/docs/guides/forms' },
        { label: 'Performance', path: '/docs/guides/performance' },
        { label: 'Migration', path: '/docs/guides/migration' },
      ],
    },
  ];
}
