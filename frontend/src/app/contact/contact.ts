import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { timeout } from 'rxjs';
import { PROFILE } from '../portfolio.data';
import { ContactService } from './contact.service';

type Field = 'name' | 'email' | 'subject' | 'message';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly service = inject(ContactService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly profile = PROFILE;
  protected readonly status = signal<'idle' | 'sending' | 'sent'>('idle');
  protected readonly failure = signal('');

  // Limits match ContactRequest.cs in the API.
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    subject: ['', Validators.maxLength(150)],
    message: ['', [Validators.required, Validators.pattern(/\S/), Validators.minLength(10), Validators.maxLength(4000)]],
    website: [''],
  });

  protected error(field: Field): string {
    const { errors, touched } = this.form.controls[field];
    if (!errors || !touched) return '';
    if (errors['maxlength']) return `Keep this under ${errors['maxlength'].requiredLength} characters.`;
    if (field === 'name') return 'Enter your name.';
    if (field === 'email') return errors['required'] ? 'Enter your email address.' : 'Enter a valid email address.';
    return errors['minlength'] ? 'Write at least 10 characters.' : 'Write a message.';
  }

  constructor() {
    this.service.wake();
  }

  protected submit(): void {
    if (this.status() === 'sending') return;
    this.failure.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.host.nativeElement.querySelector<HTMLElement>('input.ng-invalid, textarea.ng-invalid')?.focus();
      return;
    }

    this.status.set('sending');
    this.service
      .send(this.form.getRawValue())
      .pipe(timeout(45_000))
      .subscribe({
        next: () => {
          this.form.reset();
          this.status.set('sent');
        },
        error: (err: unknown) => {
          this.status.set('idle');
          this.failure.set(this.describe(err));
        },
      });
  }

  private describe(err: unknown): string {
    const code = err instanceof HttpErrorResponse ? err.status : 0;
    if (code === 429) return 'You have sent several messages already. Try again in 10 minutes, or email me directly.';
    if (code === 400) return 'Some details were not accepted. Check each field and send it again.';
    return 'Your message was not sent. Try again, or email me directly.';
  }
}
