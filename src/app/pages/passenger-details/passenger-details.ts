import { Component, inject, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-passenger-details',
  imports: [CommonModule, ReactiveFormsModule,],
  templateUrl: './passenger-details.html',
  styleUrl: './passenger-details.css',
})
export class PassengerDetails implements OnInit {
  @Input() seatId!: number;
  @Output() formSubmit = new EventEmitter<any>();

  PassengerForm!: FormGroup;
  private fb = inject(FormBuilder);

  ngOnInit() {
    this.PassengerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      age: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      type: [0, Validators.required],   
      gender: [0, Validators.required],
      seatId: [{value: this.seatId, disabled: true}, Validators.required]
    });
  }

  onSubmit() {
    if (this.PassengerForm.valid) {
      const payload = { 
        ...this.PassengerForm.getRawValue(),
        seatId: this.seatId 
      };
      this.formSubmit.emit(payload);
    } else {
      this.PassengerForm.markAllAsTouched();
    }
  }
}
