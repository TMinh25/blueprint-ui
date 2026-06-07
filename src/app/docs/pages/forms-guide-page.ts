import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-forms-guide-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="docs-page bp-prose">
      <h1>Forms</h1>
      <p class="lead">Blueprint form controls work with both template-driven and reactive forms.</p>

      <h2>Reactive forms</h2>
      <pre class="code"><code>form = inject(FormBuilder).group(&#123;
  email: ['', [Validators.required, Validators.email]],
  plan: ['free'],
  notify: [true],
&#125;);</code></pre>
      <pre class="code"><code>&lt;form [formGroup]="form"&gt;
  &lt;input bpInput formControlName="email"
         [invalid]="form.controls.email.invalid &amp;&amp; form.controls.email.touched" /&gt;

  &lt;bp-radio-group formControlName="plan"&gt;
    &lt;bp-radio value="free"&gt;Free&lt;/bp-radio&gt;
    &lt;bp-radio value="pro"&gt;Pro&lt;/bp-radio&gt;
  &lt;/bp-radio-group&gt;

  &lt;bp-switch formControlName="notify"&gt;Email me&lt;/bp-switch&gt;
&lt;/form&gt;</code></pre>

      <h2>Validation styling</h2>
      <p>Bind the <code>invalid</code> input to your control's error state to show the error style and set <code>aria-invalid</code>:</p>
      <pre class="code"><code>&lt;input bpInput [invalid]="ctrl.invalid &amp;&amp; ctrl.touched" /&gt;</code></pre>

      <h2>Template-driven</h2>
      <pre class="code"><code>&lt;bp-checkbox [(ngModel)]="agree"&gt;I agree&lt;/bp-checkbox&gt;
&lt;select bpSelect [(ngModel)]="country"&gt;…&lt;/select&gt;</code></pre>

      <p>All controls implement <code>ControlValueAccessor</code>, so <code>required</code>, <code>disabled</code> and validation states behave exactly like native form controls.</p>
    </article>
  `,
})
export class FormsGuidePage {}
