import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css',
  providers: [TripDataService]
})
export class EditTripComponent implements OnInit {
  editForm: FormGroup;
  submitted = false;
  message: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private tripDataService: TripDataService
  ) {
    this.editForm = this.formBuilder.group({
      _id: [''],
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
    const tripCode = this.route.snapshot.paramMap.get('code');
    if (tripCode) {
      this.tripDataService.getTrip(tripCode).subscribe({
        next: (value: any) => {
          const trip = value[0];
          this.editForm.patchValue({
            _id: trip._id,
            code: trip.code,
            name: trip.name,
            length: trip.length,
            start: trip.start,
            resort: trip.resort,
            perPerson: trip.perPerson,
            image: trip.image,
            description: trip.description,
          });
        },
        error: (error: any) => {
          console.log('Error: ' + error);
        }
      });
    }
  }

  get formValues() {
    return this.editForm.controls;
  }

  saveTrip(): boolean {
    this.submitted = true;
    if (this.editForm.invalid) {
      this.message = 'Please fill out all required fields.';
      return false;
    }
    let trip: Trip = {
      _id: this.formValues['_id'].value,
      code: this.formValues['code'].value,
      name: this.formValues['name'].value,
      length: this.formValues['length'].value,
      start: this.formValues['start'].value,
      resort: this.formValues['resort'].value,
      perPerson: this.formValues['perPerson'].value,
      image: this.formValues['image'].value,
      description: this.formValues['description'].value,
    };
    this.tripDataService.updateTrip(trip).subscribe({
      next: (value: any) => {
        console.log('Updated.');
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      }
    });
    this.router.navigate(['']);
    return true;
  }
}