import { Component, ChangeDetectionStrategy, input, computed, signal } from '@angular/core';

export type BpAvatarSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Blueprint UI Avatar — image with initials fallback.
 *
 * @example
 * <bp-avatar name="Ada Lovelace" src="/ada.jpg" size="lg" />
 */
@Component({
  selector: 'bp-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (src() && !failed()) {
      <img class="bp-avatar__img" [src]="src()" [alt]="name()" (error)="failed.set(true)" />
    } @else {
      <span class="bp-avatar__initials" aria-hidden="true">{{ initials() }}</span>
      <span class="bp-sr-only">{{ name() }}</span>
    }
  `,
  host: {
    '[class]': 'classes()',
    '[attr.role]': "'img'",
    '[attr.aria-label]': 'name()',
  },
  styleUrl: './avatar.scss',
})
export class Avatar {
  readonly name = input<string>('');
  readonly src = input<string>('');
  readonly size = input<BpAvatarSize>('md');
  readonly square = input(false);

  protected readonly failed = signal(false);

  protected readonly classes = computed(() => ({
    'bp-avatar': true,
    [`bp-avatar--${this.size()}`]: true,
    'bp-avatar--square': this.square(),
  }));

  protected readonly initials = computed(() => {
    const parts = this.name().trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  });
}
