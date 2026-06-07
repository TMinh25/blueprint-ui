import {
  Injectable,
  Inject,
  PLATFORM_ID,
  signal,
  computed,
  effect,
  Signal,
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

/** User-selectable theme preference. `system` follows the OS setting. */
export type ThemeMode = 'light' | 'dark' | 'hc' | 'system';
/** Theme actually applied to the DOM (never `system`). */
export type ResolvedTheme = 'light' | 'dark' | 'hc';

const STORAGE_KEY = 'bp-theme-mode';

/**
 * Runtime theme engine for Blueprint UI.
 *
 * - Signal-based, zoneless-friendly.
 * - SSR-safe: no `window`/`localStorage` access on the server.
 * - Applies `data-bp-theme` on <html>, which drives the CSS custom properties
 *   defined in `styles/_tokens.scss`.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly isBrowser: boolean;
  private readonly _mode = signal<ThemeMode>('light');
  private readonly _systemDark = signal<boolean>(false);

  /** The user's chosen preference (may be `system`). */
  readonly mode: Signal<ThemeMode> = this._mode.asReadonly();

  /** The theme currently applied to the DOM. */
  readonly resolved: Signal<ResolvedTheme> = computed(() => {
    const mode = this._mode();
    if (mode === 'system') {
      return this._systemDark() ? 'dark' : 'light';
    }
    return mode;
  });

  readonly isDark = computed(() => this.resolved() === 'dark');

  constructor(
    @Inject(PLATFORM_ID) platformId: object,
    @Inject(DOCUMENT) private readonly document: Document,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);

    if (this.isBrowser) {
      const stored = this.readStored();
      if (stored) {
        this._mode.set(stored);
      }
      if (typeof window.matchMedia === 'function') {
        const mql = window.matchMedia('(prefers-color-scheme: dark)');
        this._systemDark.set(mql.matches);
        mql.addEventListener?.('change', (e) => this._systemDark.set(e.matches));
      }
    }

    // Keep the DOM + storage in sync with the resolved theme.
    effect(() => {
      const theme = this.resolved();
      const root = this.document.documentElement;
      root.setAttribute('data-bp-theme', theme);
      root.style.colorScheme = theme === 'dark' ? 'dark' : 'light';
      if (this.isBrowser) {
        this.writeStored(this._mode());
      }
    });
  }

  setMode(mode: ThemeMode): void {
    this._mode.set(mode);
  }

  /** Cycles light → dark → high-contrast → light. */
  toggle(): void {
    const order: ResolvedTheme[] = ['light', 'dark', 'hc'];
    const next = order[(order.indexOf(this.resolved()) + 1) % order.length];
    this._mode.set(next);
  }

  private readStored(): ThemeMode | null {
    try {
      const v = window.localStorage.getItem(STORAGE_KEY);
      return v === 'light' || v === 'dark' || v === 'hc' || v === 'system' ? v : null;
    } catch {
      return null;
    }
  }

  private writeStored(mode: ThemeMode): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      /* storage unavailable — ignore */
    }
  }
}
