import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
   selector: 'app-trip-card',
   imports: [CommonModule],
   templateUrl: './trip-card.component.html',
   styleUrl: './trip-card.component.css'
})
export class TripCardComponent implements OnInit {

    @Input('trip') trip: any;

    constructor(private router: Router) {}

    ngOnInit(): void {

    }

    editTrip(): void {
        this.router.navigate(['/edit-trip', this.trip.code]);
    }
}