import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BpText, BpHeading, BpHighlight, BpList, BpLink, BpLinkOverlay } from '@blueprint-ui/core';

describe('BpText', () => {
  it('applies size, weight and color classes', () => {
    const fixture = TestBed.createComponent(BpText);
    fixture.componentRef.setInput('size', 'lg');
    fixture.componentRef.setInput('weight', 'bold');
    fixture.componentRef.setInput('color', 'muted');
    fixture.detectChanges();
    const cls = (fixture.nativeElement as HTMLElement).className;
    expect(cls).toContain('bp-text--lg');
    expect(cls).toContain('bp-text--w-bold');
    expect(cls).toContain('bp-text--muted');
  });

  it('toggles truncate via the bare booleanAttribute', () => {
    const fixture = TestBed.createComponent(BpText);
    fixture.componentRef.setInput('truncate', '');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).className).toContain('bp-text--truncate');
  });
});

describe('BpHeading', () => {
  it('exposes role/aria-level and a size class derived from level', () => {
    const fixture = TestBed.createComponent(BpHeading);
    fixture.componentRef.setInput('level', 1);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    expect(host.getAttribute('role')).toBe('heading');
    expect(host.getAttribute('aria-level')).toBe('1');
    expect(host.className).toContain('bp-heading--h1');
  });

  it('allows the visual size to be overridden independently of level', () => {
    const fixture = TestBed.createComponent(BpHeading);
    fixture.componentRef.setInput('level', 2);
    fixture.componentRef.setInput('size', 'display');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).className).toContain('bp-heading--display');
  });
});

describe('BpHighlight', () => {
  it('wraps every case-insensitive match in <mark>', () => {
    const fixture = TestBed.createComponent(BpHighlight);
    fixture.componentRef.setInput('text', 'Hello world, hello again');
    fixture.componentRef.setInput('query', 'hello');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('mark').length).toBe(2);
  });

  it('renders plain text when the query is empty', () => {
    const fixture = TestBed.createComponent(BpHighlight);
    fixture.componentRef.setInput('text', 'Nothing to mark');
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    expect(host.querySelectorAll('mark').length).toBe(0);
    expect(host.textContent).toContain('Nothing to mark');
  });
});

describe('BpList', () => {
  it('reflects ordered and marker inputs as classes', () => {
    const fixture = TestBed.createComponent(BpList);
    fixture.componentRef.setInput('ordered', '');
    fixture.componentRef.setInput('marker', false);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    expect(host.getAttribute('role')).toBe('list');
    expect(host.className).toContain('bp-list--ordered');
    expect(host.className).toContain('bp-list--no-marker');
  });
});

describe('BpLink / BpLinkOverlay directives', () => {
  @Component({
    imports: [BpLink, BpLinkOverlay],
    template: `
      <a bpLink variant="underline" color="inherit" href="#a">link</a>
      <a bpLinkOverlay href="#b">overlay</a>
    `,
  })
  class Host {}

  it('applies link classes from the directive inputs', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const anchors = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
    expect(anchors[0].className).toContain('bp-link');
    expect(anchors[0].className).toContain('bp-link--underline');
    expect(anchors[0].className).toContain('bp-link--inherit');
    expect(anchors[1].className).toContain('bp-link-overlay');
  });
});
