import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button, Badge, Card, BpInput } from '@blueprint-ui/core';

interface Feature {
  icon: string;
  title: string;
  desc: string;
}

interface EcosystemItem {
  name: string;
  desc: string;
  status: 'Available' | 'Planned';
}

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Button, Badge, Card, BpInput],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly installCmd = 'npm install @blueprint-ui/core';
  protected readonly copied = signal(false);

  protected readonly features: Feature[] = [
    { icon: '⚡', title: 'Angular Native', desc: 'Standalone components, Signals and CDK — no React or wrappers.' },
    { icon: '♿', title: 'Accessible by Default', desc: 'WCAG AA, full keyboard support and ARIA baked into every component.' },
    { icon: '🎨', title: 'Fully Themeable', desc: 'Design tokens as CSS variables. Light, dark and high-contrast out of the box.' },
    { icon: '🛡️', title: 'Type Safe', desc: 'Strict TypeScript APIs with typed inputs, outputs and tokens.' },
    { icon: '🚀', title: 'Production Ready', desc: 'SSR-ready, tree-shakeable and performance-budgeted.' },
    { icon: '🏢', title: 'Enterprise Scale', desc: 'Consistent design language built for large teams and apps.' },
  ];

  protected readonly ecosystem: EcosystemItem[] = [
    { name: 'Blueprint UI Core', desc: 'The component library.', status: 'Available' },
    { name: 'Blueprint Icons', desc: 'A crafted SVG icon set.', status: 'Planned' },
    { name: 'Blueprint Charts', desc: 'Composable data visualisation.', status: 'Planned' },
    { name: 'Blueprint Themes', desc: 'Prebuilt and shareable themes.', status: 'Planned' },
    { name: 'Blueprint CLI', desc: 'Scaffolding and codegen.', status: 'Planned' },
  ];

  protected copy(): void {
    try {
      navigator.clipboard?.writeText(this.installCmd);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }
}
