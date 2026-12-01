import { Component, inject, signal } from '@angular/core';
import { TicketService } from '../../services/ticket.service';
import { ReactiveFormsModule } from '@angular/forms';
import { form, FormField, required, schema } from '@angular/forms/signals';
import { single } from 'rxjs';
import { Event } from '@angular/router';
import { Router } from '@angular/router';
interface FormData {
  status: 'open' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  subject: string;
  message: string;
}
@Component({
  imports: [ReactiveFormsModule, FormField],
  selector: 'app-edit-ticket',
  styleUrl: './edit-ticket.scss',
  templateUrl: './edit-ticket.html',
})
export class EditTicket {
  ticketService = inject(TicketService);
  selectedTicket = this.ticketService.selectedTicket;

  isSavedSuccessful = signal<boolean>(false);
  isDeletingSuccessful = signal<boolean>(false);
  showError = signal<boolean>(false);

  router = inject(Router);

  formModel = signal<FormData>({
    priority: 'low' as 'low' | 'medium' | 'high',
    status: 'open' as 'open' | 'in-progress' | 'resolved',
    subject: '',
    message: '',
  });
  form = form(this.formModel, (schema) => {
    required(schema.priority, {
      message: 'Priority is required.',
    });
    required(schema.status, {
      message: 'Status is required.',
    });
    required(schema.subject, {
      message: 'Subject is required.',
    });
    required(schema.message, {
      message: 'Message is required.',
    });
  });

  ngOnInit() {
    const ticket = this.selectedTicket();
    if (ticket) {
      this.formModel.set({
        subject: ticket.subject,
        message: ticket.message,
        priority: ticket.priority,
        status: ticket.status,
      });
    }
  }
  submit(event: SubmitEvent) {
    event.preventDefault();

    if (this.form().invalid()) {
      console.log('in valid');
      return;
    }
    const ticket = this.selectedTicket();

    if (!ticket) {
      return;
    }
    this.ticketService.updateTicket(ticket._id, this.formModel()).subscribe({
      next: (res) => {
        this.isSavedSuccessful.set(true);
        this.ticketService.getTickets('', '').subscribe({
          next: (res) => {
            this.ticketService.ticketList.set(res.data);
          },
          error: (err) => {
            console.error('Failed to refresh tickets:', err);
            this.showError.set(true);
          },
        });
      },
      error: (err) => {
        console.error('Failed to save ticket', err);
        this.showError.set(true);
      },
    });
  }

  deleteTicket(id: string) {
    console.log('ID being sent:', id);
    this.ticketService.deleteTicket(id).subscribe({
      next: (res) => {
        this.isDeletingSuccessful.set(true);
        this.ticketService.getTickets('', '').subscribe({
          next: (res) => {
            this.ticketService.ticketList.set(res.data);
          },
          error: (err) => {
            console.error('Failed to refresh tickets:', err);
            this.showError.set(true);
          },
        });
      },
      error: (err) => {
        console.error('Failed to save ticket', err);
        this.showError.set(true);
      },
    });
  }
  closeSuccessMessage(code: string) {
    if (code === 'delete') {
      this.isDeletingSuccessful.set(false);
      this.ticketService.selectedTicket.set(null);
    } else if (code === 'save') {
      this.isSavedSuccessful.set(false);
      this.ticketService.selectedTicket.set(null);
    }
  }
}
