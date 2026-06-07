import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Checkbox } from '@blueprint-ui/core';

describe('Checkbox', () => {
  let fixture: ComponentFixture<Checkbox>;
  beforeEach(() => {
    fixture = TestBed.createComponent(Checkbox);
    fixture.detectChanges();
  });
  const input = (): HTMLInputElement => fixture.nativeElement.querySelector('input[type=checkbox]');

  it('renders an unchecked native checkbox by default', () => {
    expect(input()).toBeTruthy();
    expect(input().checked).toBe(false);
  });

  it('writeValue updates the checked state (ControlValueAccessor)', () => {
    fixture.componentInstance.writeValue(true);
    fixture.detectChanges();
    expect(input().checked).toBe(true);
  });

  it('emits through registerOnChange when toggled', () => {
    let value: boolean | undefined;
    fixture.componentInstance.registerOnChange((v: boolean) => (value = v));
    input().click();
    expect(value).toBe(true);
  });

  it('setDisabledState disables the input', () => {
    fixture.componentInstance.setDisabledState(true);
    fixture.detectChanges();
    expect(input().disabled).toBe(true);
  });
});
