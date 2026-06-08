import { Routes } from '@angular/router';

const docPage = (path: string, loader: () => Promise<any>, name: string, title: string) => ({
  path,
  loadComponent: () => loader().then((m) => m[name]),
  title: `${title} — Blueprint UI`,
});

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    title: 'Blueprint UI — Build Angular applications with confidence',
  },
  {
    path: 'docs',
    loadComponent: () => import('./docs/docs-layout').then((m) => m.DocsLayout),
    children: [
      { path: '', redirectTo: 'getting-started/installation', pathMatch: 'full' },

      docPage('getting-started/installation', () => import('./docs/pages/installation-page'), 'InstallationPage', 'Installation'),
      docPage('getting-started/quick-start', () => import('./docs/pages/quick-start-page'), 'QuickStartPage', 'Quick Start'),
      docPage('getting-started/angular-integration', () => import('./docs/pages/angular-integration-page'), 'AngularIntegrationPage', 'Angular Integration'),

      docPage('foundations/tokens', () => import('./docs/pages/tokens-page'), 'TokensPage', 'Design Tokens'),
      docPage('foundations/colors', () => import('./docs/pages/colors-page'), 'ColorsPage', 'Colors'),
      docPage('foundations/typography', () => import('./docs/pages/typography-page'), 'TypographyPage', 'Typography'),

      docPage('theming/builder', () => import('./docs/pages/theme-builder-page'), 'ThemeBuilderPage', 'Theme Builder'),
      docPage('theming/dark-mode', () => import('./docs/pages/dark-mode-page'), 'DarkModePage', 'Dark Mode'),
      docPage('theming/custom-themes', () => import('./docs/pages/custom-themes-page'), 'CustomThemesPage', 'Custom Themes'),

      docPage('guides/accessibility', () => import('./docs/pages/accessibility-page'), 'AccessibilityPage', 'Accessibility'),
      docPage('guides/best-practices', () => import('./docs/pages/best-practices-page'), 'BestPracticesPage', 'Best Practices'),
      docPage('guides/forms', () => import('./docs/pages/forms-guide-page'), 'FormsGuidePage', 'Forms'),
      docPage('guides/performance', () => import('./docs/pages/performance-page'), 'PerformancePage', 'Performance'),
      docPage('guides/migration', () => import('./docs/pages/migration-page'), 'MigrationPage', 'Migration'),

      docPage('components/layout', () => import('./docs/pages/layout-page'), 'LayoutPage', 'Layout'),

      docPage('components/typography', () => import('./docs/pages/typography-components-page'), 'TypographyComponentsPage', 'Typography'),

      docPage('components/button', () => import('./docs/pages/button-page'), 'ButtonPage', 'Button'),
      docPage('components/input', () => import('./docs/pages/input-page'), 'InputPage', 'Input'),
      docPage('components/select', () => import('./docs/pages/select-page'), 'SelectPage', 'Select'),
      docPage('components/checkbox', () => import('./docs/pages/checkbox-page'), 'CheckboxPage', 'Checkbox'),
      docPage('components/switch', () => import('./docs/pages/switch-page'), 'SwitchPage', 'Switch'),
      docPage('components/radio', () => import('./docs/pages/radio-page'), 'RadioPage', 'Radio'),

      docPage('components/card', () => import('./docs/pages/card-page'), 'CardPage', 'Card'),
      docPage('components/badge', () => import('./docs/pages/badge-page'), 'BadgePage', 'Badge'),
      docPage('components/avatar', () => import('./docs/pages/avatar-page'), 'AvatarPage', 'Avatar'),
      docPage('components/accordion', () => import('./docs/pages/accordion-page'), 'AccordionPage', 'Accordion'),
      docPage('components/table', () => import('./docs/pages/table-page'), 'TablePage', 'Table'),

      docPage('components/alert', () => import('./docs/pages/alert-page'), 'AlertPage', 'Alert'),
      docPage('components/spinner', () => import('./docs/pages/spinner-page'), 'SpinnerPage', 'Spinner'),
      docPage('components/progress', () => import('./docs/pages/progress-page'), 'ProgressPage', 'Progress'),
      docPage('components/toast', () => import('./docs/pages/toast-page'), 'ToastPage', 'Toast'),

      docPage('components/tabs', () => import('./docs/pages/tabs-page'), 'TabsPage', 'Tabs'),
      docPage('components/breadcrumb', () => import('./docs/pages/breadcrumb-page'), 'BreadcrumbPage', 'Breadcrumb'),
      docPage('components/menu', () => import('./docs/pages/menu-page'), 'MenuPage', 'Menu'),

      docPage('components/tooltip', () => import('./docs/pages/tooltip-page'), 'TooltipPage', 'Tooltip'),
      docPage('components/dialog', () => import('./docs/pages/dialog-page'), 'DialogPage', 'Dialog'),
      docPage('components/drawer', () => import('./docs/pages/drawer-page'), 'DrawerPage', 'Drawer'),
      docPage('components/popover', () => import('./docs/pages/popover-page'), 'PopoverPage', 'Popover'),
    ],
  },
  { path: '**', redirectTo: '' },
];
