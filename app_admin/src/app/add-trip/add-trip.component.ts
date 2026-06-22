import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-add-trip',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-trip.component.html',
  styleUrl: './add-trip.component.css',
  providers: [TripDataService]
})
export class AddTripComponent implements OnInit {
  addForm: FormGroup;
  submitted = false;
  message: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripDataService: TripDataService
  ) {
    this.addForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

  ngOnInit(): void {
  }

  get formValues() {
    return this.addForm.controls;
  }

  saveTrip(): boolean {
    this.submitted = true;
    if (this.addForm.invalid) {
      this.message = 'Please fill out all required fields.';
      return false;
    }
    let trip: Trip = {
      _id: '',
      code: this.formValues['code'].value,
      name: this.formValues['name'].value,
      length: this.formValues['length'].value,
      start: this.formValues['start'].value,
      resort: this.formValues['resort'].value,
      perPerson: this.formValues['perPerson'].value,
      image: this.formValues['image'].value,
      description: this.formValues['description'].value,
    };
    console.log(JSON.stringify(trip));
    this.tripDataService.addTrip(trip).subscribe({
      next: (value: any) => {
        console.log('Saved.');
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      }
    });
    this.router.navigate(['']);
    return true;
  }
}