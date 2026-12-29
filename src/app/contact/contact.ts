import { Component } from '@angular/core';
import { inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  private readonly fb = inject(FormBuilder);

protected readonly form = this.fb.nonNullable.group({
  email: ['', [Validators.required, Validators.email]],
  message: ['', Validators.required],
});

protected readonly sent = signal(false);

protected send() {
  console.log(this.form.getRawValue());
  this.sent.set(true);
}
}
