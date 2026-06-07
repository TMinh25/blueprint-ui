import { TestBed } from '@angular/core/testing';
import { Badge } from '@blueprint-ui/core';

describe('Badge', () => {
  it('applies default color and variant classes', () => {
    const fixture = TestBed.createComponent(Badge);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    expect(host.className).toContain('bp-badge--primary');
    expect(host.className).toContain('bp-badge--subtle');
  });

  it('supports the bare pill attribute via booleanAttribute', () => {
    const fixture = TestBed.createComponent(Badge);
    fixture.componentRef.setInput('pill', '');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).className).toContain('bp-badge--pill');
  });
});
