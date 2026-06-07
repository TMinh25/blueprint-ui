import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import {
  Button,
  Badge,
  Card,
  BpButtonVariant,
  BpButtonColor,
  BpButtonSize,
} from '@blueprint-ui/core';

interface ApiRow {
  name: string;
  type: string;
  default: string;
  description: string;
}

@Component({
  selector: 'app-button-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, Badge, Card],
  templateUrl: './button-page.html',
  styleUrl: './button-page.scss',
})
export class ButtonPage {
  // Playground state
  protected readonly variant = signal<BpButtonVariant>('solid');
  protected readonly color = signal<BpButtonColor>('primary');
  protected readonly size = signal<BpButtonSize>('md');
  protected readonly loading = signal(false);
  protected readonly disabled = signal(false);
  protected readonly rounded = signal(false);

  protected readonly variants: BpButtonVariant[] = ['solid', 'outline', 'ghost', 'link'];
  protected readonly colors: BpButtonColor[] = ['primary', 'secondary', 'success', 'warning', 'danger'];
  protected readonly sizes: BpButtonSize[] = ['sm', 'md', 'lg'];

  protected readonly generatedCode = computed(() => {
    const attrs: string[] = [];
    if (this.variant() !== 'solid') attrs.push(`variant="${this.variant()}"`);
    if (this.color() !== 'primary') attrs.push(`color="${this.color()}"`);
    if (this.size() !== 'md') attrs.push(`size="${this.size()}"`);
    if (this.rounded()) attrs.push('[rounded]="true"');
    if (this.loading()) attrs.push('[loading]="true"');
    if (this.disabled()) attrs.push('[disabled]="true"');
    const a = attrs.length ? ' ' + attrs.join(' ') : '';
    return `<bp-button${a}>Button</bp-button>`;
  });

  protected readonly inputs: ApiRow[] = [
    { name: 'variant', type: `'solid' | 'outline' | 'ghost' | 'link'`, default: `'solid'`, description: 'Visual style of the button.' },
    { name: 'color', type: `'primary' | 'secondary' | 'success' | 'warning' | 'danger'`, default: `'primary'`, description: 'Semantic color.' },
    { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Control height and padding.' },
    { name: 'type', type: `'button' | 'submit' | 'reset'`, default: `'button'`, description: 'Native button type.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables interaction.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Shows a spinner and blocks clicks.' },
    { name: 'full', type: 'boolean', default: 'false', description: 'Stretches to full width.' },
    { name: 'rounded', type: 'boolean', default: 'false', description: 'Pill-shaped corners.' },
    { name: 'elevated', type: 'boolean', default: 'false', description: 'Adds a drop shadow.' },
  ];

  protected readonly outputs: ApiRow[] = [
    { name: 'pressed', type: 'EventEmitter<MouseEvent>', default: '—', description: 'Emitted on click when not disabled/loading.' },
  ];

  protected setVariant(v: string) { this.variant.set(v as BpButtonVariant); }
  protected setColor(v: string) { this.color.set(v as BpButtonColor); }
  protected setSize(v: string) { this.size.set(v as BpButtonSize); }
}
