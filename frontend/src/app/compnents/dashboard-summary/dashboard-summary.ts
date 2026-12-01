import { Component, inject } from '@angular/core';
import { TicketService } from '../../services/ticket.service';

@Component({
  imports: [],
  selector: 'app-dashboard-summary',
  styleUrl: './dashboard-summary.scss',
  templateUrl: './dashboard-summary.html',
})
export class DashboardSummary {
  ticketService = inject(TicketService);
  totalTickets = this.ticketService.totalTickets;
  openTickets = this.ticketService.openTickets;
  inProgressTicket = this.ticketService.inProgressTicket;
  resolvedTickets = this.ticketService.resolvedTickets;
}
