import {
  Directive,
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  inject,
  input,
  OnDestroy,
  HostListener,
} from '@angular/core';
import {
  Overlay,
  OverlayRef,
  ConnectedPosition,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';

export type BpTooltipPosition = 'top' | 'bottom' | 'left' | 'right';

/** Internal component rendered inside the tooltip overlay. */
@Component({
  selector: 'bp-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '{{ text }}',
  host: { class: 'bp-tooltip', role: 'tooltip' },
  styles: [
    `
      .bp-tooltip {
        display: block;
        max-width: 240px;
        padding: var(--bp-space-1) var(--bp-space-2);
        margin: var(--bp-space-1);
        font-size: var(--bp-fs-label);
        line-height: 1.4;
        color: var(--bp-text-inverse);
        background: var(--bp-text);
        border-radius: var(--bp-radius-sm);
        box-shadow: var(--bp-shadow-md);
        animation: bp-tooltip-in 0.12s ease-out;
      }
      @keyframes bp-tooltip-in {
        from {
          opacity: 0;
        }
      }
    `,
  ],
})
export class TooltipComponent {
  text = '';
}

const POSITIONS: Record<BpTooltipPosition, ConnectedPosition> = {
  top: { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom' },
  bottom: { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top' },
  left: { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center' },
  right: { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center' },
};

/**
 * Blueprint UI Tooltip — accessible, CDK-positioned hover/focus hint.
 *
 * @example
 * <button bpTooltip="Delete item" tooltipPosition="top">🗑</button>
 */
@Directive({
  selector: '[bpTooltip]',
})
export class BpTooltip implements OnDestroy {
  private readonly overlay = inject(Overlay);
  private readonly host = inject(ElementRef<HTMLElement>);
  private overlayRef?: OverlayRef;

  readonly text = input.required<string>({ alias: 'bpTooltip' });
  readonly position = input<BpTooltipPosition>('top', { alias: 'tooltipPosition' });

  @HostListener('mouseenter')
  @HostListener('focus')
  show(): void {
    if (this.overlayRef?.hasAttached() || !this.text()) return;
    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(this.host)
      .withPositions([POSITIONS[this.position()], POSITIONS.bottom, POSITIONS.top]);

    this.overlayRef ??= this.overlay.create({
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
    });

    const ref = this.overlayRef.attach(new ComponentPortal(TooltipComponent));
    ref.instance.text = this.text();
  }

  @HostListener('mouseleave')
  @HostListener('blur')
  hide(): void {
    this.overlayRef?.detach();
  }

  ngOnDestroy(): void {
    this.overlayRef?.dispose();
  }
}
