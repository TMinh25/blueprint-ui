import { Component, ChangeDetectionStrategy, input, computed, booleanAttribute } from '@angular/core';

export type BpCardVariant = 'elevated' | 'outline' | 'filled';

/**
 * Blueprint UI Card — a flexible surface container.
 *
 * Optional header/footer slots are projected by attribute:
 * @example
 * <bp-card variant="elevated">
 *   <div bpCardHeader>Title</div>
 *   Body content
 *   <div bpCardFooter><bp-button>Action</bp-button></div>
 * </bp-card>
 */
@Component({
  selector: 'bp-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bp-card__header"><ng-content select="[bpCardHeader]" /></div>
    <div class="bp-card__body"><ng-content /></div>
    <div class="bp-card__footer"><ng-content select="[bpCardFooter]" /></div>
  `,
  host: {
    '[class]': 'classes()',
  },
  styleUrl: './card.scss',
})
export class Card {
  readonly variant = input<BpCardVariant>('elevated');
  readonly interactive = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() => ({
    'bp-card': true,
    [`bp-card--${this.variant()}`]: true,
    'bp-card--interactive': this.interactive(),
  }));
}
