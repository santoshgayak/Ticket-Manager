import { NgFor } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { TicketService } from '../../services/ticket.service';
import { EditTicket } from '../edit-ticket/edit-ticket';
import { RouterLink, RouterLinkActive } from '@angular/router';
interface TicketStruct {
  _id: string;
  customerName: string;
  customerEmail: string;
  subject: string;
  message: string;
  status: 'open' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

@Component({
  imports: [NgFor, EditTicket, RouterLink, RouterLinkActive],
  selector: 'app-ticket-list',
  styleUrl: './ticket-list.scss',
  templateUrl: './ticket-list.html',
})
export class TicketList {
  ticketService = inject(TicketService);
  selectedTicket = this.ticketService.selectedTicket;
  ticketList = this.ticketService.ticketList;
  addTicketPresses = signal<boolean>(false);
  openAlert = signal<boolean>(false);
  ticketSelected = signal<string | null>(null);
  openDeleteConfirmation = signal<boolean>(false);
  onStatusValue = '';
  priorityValue = '';

  ngOnInit() {
    this.getTickets(this.onStatusValue, this.priorityValue);
  }

  onStatusChange($event: Event) {
    this.onStatusValue = ($event.target as HTMLSelectElement).value;
    this.getTickets(this.onStatusValue, this.priorityValue);
  }

  onPriorityChange($event: Event) {
    this.priorityValue = ($event.target as HTMLSelectElement).value;
    this.getTickets(this.onStatusValue, this.priorityValue);
  }
  getTickets(status: string, priority: string) {
    this.ticketService.getTickets(status, priority).subscribe({
      next: (res) => {
        console.log(res);
        this.ticketList.set(res.data);
      },
    });
  }
  onTicketCardClick(id: string) {
    console.log('Clicked: ', id);
    this.ticketService.getOneTicket(id).subscribe({
      next: (res) => {
        this.ticketService.selectedTicket.set(res.data);
        console.log('this is ticket', res);
      },
      error: (err) => {
        console.error('GET ONE TICKET ERROR:', err);
      },
    });
  }
  closeSelectedTicket() {
    this.ticketService.selectedTicket.set(null);
  }

  deleteTicket(id: string) {
    console.log('ID being sent:', id);
    this.openAlert.set(true);
    this.ticketService.deleteTicket(id).subscribe({
      next: (res) => {
        this.ticketService.getTickets('', '').subscribe({
          next: (res) => {
            this.ticketService.ticketList.set(res.data);
          },
          error: (err) => {
            console.error('Failed to refresh tickets:', err);
          },
        });
      },
      error: (err) => {
        console.error('Failed to save ticket', err);
      },
    });
  }
  openAlertBox(id: string) {
    this.openAlert.set(true);
    this.ticketSelected.set(id);
  }
  deleteConfirmed() {
    this.openDeleteConfirmation.set(true);

    const id = this.ticketSelected();
    if (!id) {
      return;
    }
    setTimeout(() => {
      this.openDeleteConfirmation.set(false);
    }, 1000);
    this.deleteTicket(id);
    this.openAlert.set(false);
    this.ticketSelected.set(null);
  }
  openEditComp() {
    const id = this.ticketSelected();
    if (!id) {
      return;
    }
    this.ticketService.getOneTicket(id).subscribe({
      next: (res) => {
        this.ticketService.selectedTicket.set(res.data);

        // Close the "What would you like to do?" dialog
        this.openAlert.set(false);

        // Clear the temporary ID
        this.ticketSelected.set(null);
      },
      error: (err) => {
        console.error('Failed to get ticket:', err);
      },
    });
  }
}
