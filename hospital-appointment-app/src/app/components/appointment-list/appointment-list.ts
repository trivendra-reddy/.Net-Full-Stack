import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Appointment } from '../../models/appointment';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css'
})
export class AppointmentList {

  // Receive data from parent
  @Input() appointments: Appointment[] = [];

  // Send cancellation event to parent
  @Output() cancelAppointment = new EventEmitter<number>();

  cancel(id: number): void {

    this.cancelAppointment.emit(id);

  }

}