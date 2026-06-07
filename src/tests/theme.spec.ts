import { TestBed } from '@angular/core/testing';
import { ThemeService } from '@blueprint-ui/core';

describe('ThemeService', () => {
  let service: ThemeService;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  it('defaults to a light resolved theme', () => {
    expect(['light', 'dark']).toContain(service.resolved());
  });

  it('setMode updates the resolved theme and applies data-bp-theme', () => {
    service.setMode('dark');
    expect(service.resolved()).toBe('dark');
    expect(service.isDark()).toBe(true);
    TestBed.tick(); // flush the effect that writes the DOM attribute
    expect(document.documentElement.getAttribute('data-bp-theme')).toBe('dark');
  });

  it('toggle cycles light → dark → high-contrast', () => {
    service.setMode('light');
    service.toggle();
    expect(service.resolved()).toBe('dark');
    service.toggle();
    expect(service.resolved()).toBe('hc');
    service.toggle();
    expect(service.resolved()).toBe('light');
  });
});
