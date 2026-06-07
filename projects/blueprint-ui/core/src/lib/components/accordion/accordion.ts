import {
  Component,
  ChangeDetectionStrategy,
  inject,
  input,
  signal,
  computed,
  booleanAttribute,
} from '@angular/core';

let itemId = 0;

/**
 * Blueprint UI Accordion — a vertically stacked set of disclosure panels.
 *
 * @example
 * <bp-accordion [multiple]="true">
 *   <bp-accordion-item header="Section 1">Content…</bp-accordion-item>
 *   <bp-accordion-item header="Section 2">Content…</bp-accordion-item>
 * </bp-accordion>
 */
@Component({
  selector: 'bp-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { class: 'bp-accordion' },
  styles: [
    `
      .bp-accordion,
      :host {
        display: block;
        border: 1px solid var(--bp-border);
        border-radius: var(--bp-radius-md);
        overflow: hidden;
      }
    `,
  ],
})
export class Accordion {
  readonly multiple = input(false, { transform: booleanAttribute });
  private readonly openIds = signal<Set<string>>(new Set());

  isOpen(id: string): boolean {
    return this.openIds().has(id);
  }

  toggle(id: string): void {
    this.openIds.update((set) => {
      const next = new Set(this.multiple() ? set : []);
      if (set.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }
}

@Component({
  selector: 'bp-accordion-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h3 class="bp-acc__heading">
      <button
        type="button"
        class="bp-acc__trigger"
        [attr.aria-expanded]="open()"
        [attr.aria-controls]="panelId"
        [id]="triggerId"
        (click)="parent.toggle(id)"
      >
        <span>{{ header() }}</span>
        <svg class="bp-acc__chevron" [class.bp-acc__chevron--open]="open()" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </h3>
    @if (open()) {
      <div class="bp-acc__panel" role="region" [id]="panelId" [attr.aria-labelledby]="triggerId">
        <div class="bp-acc__body"><ng-content /></div>
      </div>
    }
  `,
  host: { class: 'bp-acc-item' },
  styleUrl: './accordion.scss',
})
export class AccordionItem {
  protected readonly parent = inject(Accordion);
  readonly id = `bp-acc-${itemId++}`;
  readonly panelId = `${this.id}-panel`;
  readonly triggerId = `${this.id}-trigger`;
  readonly header = input<string>('');

  protected readonly open = computed(() => this.parent.isOpen(this.id));
}
