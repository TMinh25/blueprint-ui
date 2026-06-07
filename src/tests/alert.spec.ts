import { TestBed } from '@angular/core/testing';
import { Alert } from '@blueprint-ui/core';

describe('Alert', () => {
  it('uses role="status" for success', () => {
    const fixture = TestBed.createComponent(Alert);
    fixture.componentRef.setInput('status', 'success');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.bp-alert').getAttribute('role')).toBe('status');
  });

  it('uses role="alert" for danger', () => {
    const fixture = TestBed.createComponent(Alert);
    fixture.componentRef.setInput('status', 'danger');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.bp-alert').getAttribute('role')).toBe('alert');
  });

  it('emits dismissed when the close button is clicked', () => {
    const fixture = TestBed.createComponent(Alert);
    fixture.componentRef.setInput('dismissible', true);
    fixture.detectChanges();
    let dismissed = false;
    fixture.componentInstance.dismissed.subscribe(() => (dismissed = true));
    fixture.nativeElement.querySelector('.bp-alert__close').click();
    expect(dismissed).toBe(true);
  });
});
