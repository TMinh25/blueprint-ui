import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Button } from '@blueprint-ui/core';

describe('Button', () => {
  let fixture: ComponentFixture<Button>;
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [Button] });
    fixture = TestBed.createComponent(Button);
  });
  const btn = (): HTMLButtonElement => fixture.nativeElement.querySelector('button');

  it('renders a native button with default classes', () => {
    fixture.detectChanges();
    expect(btn()).toBeTruthy();
    expect(btn().className).toContain('bp-btn--solid');
    expect(btn().className).toContain('bp-btn--primary');
  });

  it('reflects variant, color and size inputs', () => {
    fixture.componentRef.setInput('variant', 'outline');
    fixture.componentRef.setInput('color', 'danger');
    fixture.componentRef.setInput('size', 'lg');
    fixture.detectChanges();
    expect(btn().className).toContain('bp-btn--outline');
    expect(btn().className).toContain('bp-btn--danger');
    expect(btn().className).toContain('bp-btn--lg');
  });

  it('disables and sets aria-busy when loading', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();
    expect(btn().disabled).toBe(true);
    expect(btn().getAttribute('aria-busy')).toBe('true');
  });

  it('does not emit pressed when disabled', () => {
    let pressed = 0;
    fixture.componentInstance.pressed.subscribe(() => pressed++);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    btn().click();
    expect(pressed).toBe(0);
  });

  it('emits pressed when enabled', () => {
    let pressed = 0;
    fixture.componentInstance.pressed.subscribe(() => pressed++);
    fixture.detectChanges();
    btn().click();
    expect(pressed).toBe(1);
  });
});
