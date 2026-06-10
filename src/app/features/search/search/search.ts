import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-search',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
  ],
  templateUrl: './search.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './search.scss',
})
export class Search {

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.form = this.fb.group({
      from: ['Sydney', Validators.required],
      to: ['Melbourne', Validators.required],
      departureDate: ['', Validators.required],
      returnDate: ['', Validators.required],
      passengers: [1, [Validators.required, Validators.min(1), Validators.max(9)]],
    });
  }


  search() {

    if (this.form.invalid) {

      this.form.markAllAsTouched();
      return;

    }

    const query = {
      ...this.form.value,
      departure: this.formatDate(this.form.value.departure),
      returnDate: this.formatDate(this.form.value.returnDate),
    };

    this.router.navigate(['/flights'], { queryParams: query });

  }

  private formatDate(value: Date | string | null): string {
    if (!value) {
      return '';
    }

    if (typeof value === 'string') {
      return value;
    }

    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, '0');
    const day = String(value.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;

  }


}
