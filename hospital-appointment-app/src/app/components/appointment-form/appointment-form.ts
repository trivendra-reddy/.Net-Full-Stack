import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css'
})
export class AppointmentForm {

  @Output() appointmentBooked = new EventEmitter<Appointment>();
today = (() => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
})();
  patientName = '';
  age: number | null = null;
  gender = '';
  phone = '';
  email = '';

  department = '';
  doctor = '';

  appointmentDate = '';
  appointmentTime = '';

  reason = '';

  doctors: string[] = [
    'Dr. Kumar',
    'Dr. Priya',
    'Dr. Suresh',
    'Dr. Anjali',
    'Dr. Ramesh'
  ];

  departments: string[] = [
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Dermatology',
    'General Medicine'
  ];

  // Submit appointment
  bookAppointment(form: NgForm): void {

    if (form.invalid) {
      return;
    }

    const appointment: Appointment = {

      id: Date.now(),

      patientName: this.patientName,
      age: this.age!,
      gender: this.gender,
      phone: this.phone,
      email: this.email,

      department: this.department,
      doctor: this.doctor,

      appointmentDate: this.appointmentDate,
      appointmentTime: this.appointmentTime,

      reason: this.reason

    };

    // Send appointment to parent component
    this.appointmentBooked.emit(appointment);

    // Reset form
    form.resetForm();

    this.patientName = '';
    this.age = null;
    this.gender = '';
    this.phone = '';
    this.email = '';

    this.department = '';
    this.doctor = '';

    this.appointmentDate = '';
    this.appointmentTime = '';

    this.reason = '';

  }

}