import {
  Component,
  ChangeDetectionStrategy,
  contentChildren,
  inject,
  input,
  signal,
  computed,
  ElementRef,
  viewChild,
} from '@angular/core';

let tabId = 0;

/** A single tab + its panel. Use inside `<bp-tabs>`. */
@Component({
  selector: 'bp-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (isActive()) {
      <div class="bp-tab__panel" role="tabpanel" [id]="panelId" [attr.aria-labelledby]="tabBtnId">
        <ng-content />
      </div>
    }
  `,
})
export class Tab {
  readonly parent = inject(Tabs);
  readonly label = input<string>('');
  readonly index = `${tabId++}`;
  readonly panelId = `bp-tabpanel-${this.index}`;
  readonly tabBtnId = `bp-tab-${this.index}`;
  readonly isActive = computed(() => this.parent.activeTab() === this);
}

/**
 * Blueprint UI Tabs — accessible tabbed interface with roving keyboard nav.
 *
 * @example
 * <bp-tabs>
 *   <bp-tab label="Overview">…</bp-tab>
 *   <bp-tab label="Settings">…</bp-tab>
 * </bp-tabs>
 */
@Component({
  selector: 'bp-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bp-tabs__list" role="tablist" #list (keydown)="onKeydown($event)">
      @for (tab of tabs(); track tab.index; let i = $index) {
        <button
          type="button"
          role="tab"
          class="bp-tabs__tab"
          [id]="tab.tabBtnId"
          [class.is-active]="i === active()"
          [attr.aria-selected]="i === active()"
          [attr.aria-controls]="tab.panelId"
          [attr.tabindex]="i === active() ? 0 : -1"
          (click)="select(i)"
        >
          {{ tab.label() }}
        </button>
      }
    </div>
    <div class="bp-tabs__panels"><ng-content /></div>
  `,
  styleUrl: './tabs.scss',
})
export class Tabs {
  readonly tabs = contentChildren(Tab);
  readonly active = signal(0);
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');

  readonly activeTab = computed(() => this.tabs()[this.active()]);

  select(i: number): void {
    this.active.set(i);
  }

  onKeydown(event: KeyboardEvent): void {
    const count = this.tabs().length;
    if (count === 0) return;
    let next = this.active();
    switch (event.key) {
      case 'ArrowRight': next = (this.active() + 1) % count; break;
      case 'ArrowLeft': next = (this.active() - 1 + count) % count; break;
      case 'Home': next = 0; break;
      case 'End': next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    this.active.set(next);
    const buttons = this.list().nativeElement.querySelectorAll<HTMLButtonElement>('.bp-tabs__tab');
    buttons[next]?.focus();
  }
}
