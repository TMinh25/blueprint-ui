import { Directive, computed, input, booleanAttribute } from '@angular/core';

/**
 * Blueprint UI Table — styles a native `<table>` while keeping full semantics.
 *
 * @example
 * <table bpTable striped hover>
 *   <thead>…</thead>
 *   <tbody>…</tbody>
 * </table>
 */
@Directive({
  selector: 'table[bpTable]',
  host: { '[class]': 'classes()' },
})
export class BpTable {
  readonly striped = input(false, { transform: booleanAttribute });
  readonly hover = input(false, { transform: booleanAttribute });
  readonly compact = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() => ({
    'bp-table': true,
    'bp-table--striped': this.striped(),
    'bp-table--hover': this.hover(),
    'bp-table--compact': this.compact(),
  }));
}
