import { RouterLink, RouterLinkActive } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { TicketService } from '../../services/ticket.service';
import { ReactiveFormsModule } from '@angular/forms';
import { form, FormField, required, schema } from '@angular/forms/signals';
import { single } from 'rxjs';
import { Event } from '@angular/router';
import { Router } from '@angular/router';

interface newTicketFormData {
  customerName: string;
  customerEmail: string;
  subject: string;
  message: string;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'resolved';
  createdAt: Date;
}
@Component({
  imports: [RouterLink, RouterLinkActive, FormField],
  selector: 'app-add-ticket',
  styleUrl: './add-ticket.scss',
  templateUrl: './add-ticket.html',
})
export class AddTicket {
  ticketService = inject(TicketService);
  selectedTicket = this.ticketService.selectedTicket;
  isSavedSuccessful = signal<boolean>(false);
  showError = signal<boolean>(false);
  router = inject(Router);

  formModel = signal<newTicketFormData>({
    customerName: '',
    customerEmail: '',
    priority: 'low' as 'low' | 'medium' | 'high',
    status: 'open' as 'open' | 'in-progress' | 'resolved',
    subject: '',
    message: '',
    createdAt: new Date(),
  });
  form = form(this.formModel, (schema) => {
    required(schema.customerName, {
      message: 'Name is required.',
    });
    required(schema.customerEmail, {
      message: 'Email is required.',
    });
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

  submit(event: SubmitEvent) {
    event.preventDefault();
    if (this.form().invalid()) {
      console.log('in valid');
      return;
    }

    this.ticketService.postTicket(this.formModel()).subscribe({
      next: (res) => {
        console.log('After Add submission', res);
        this.ticketService.getTickets('', '').subscribe({
          next: (res) => {
            this.isSavedSuccessful.set(true);
            this.ticketService.ticketList.set(res.data);
            this.formModel.set({
              customerName: '',
              customerEmail: '',
              priority: 'low' as 'low' | 'medium' | 'high',
              status: 'open' as 'open' | 'in-progress' | 'resolved',
              subject: '',
              message: '',
              createdAt: new Date(),
            });
            setTimeout(() => {
              this.closeSuccessMessage();
            }, 4000);
          },
        });
      },
      error: (err) => {
        console.error('Failed to save ticket', err);
        this.showError.set(true);
      },
    });
  }

  closeSuccessMessage() {
    this.isSavedSuccessful.set(false);
  }
}
