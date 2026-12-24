import { Component } from '@angular/core';

import { Header } from './components/header/header';
import { AppointmentForm } from './components/appointment-form/appointment-form';
import { AppointmentList } from './components/appointment-list/appointment-list';

import { Appointment } from './models/appointment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    AppointmentForm,
    AppointmentList
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  appointments: Appointment[] = [];

  // Receive appointment from form child
  addAppointment(appointment: Appointment): void {

    this.appointments = [
      ...this.appointments,
      appointment
    ];

  }

  // Receive cancellation from list child
  removeAppointment(id: number): void {

    this.appointments = this.appointments.filter(
      appointment => appointment.id !== id
    );

  }

}