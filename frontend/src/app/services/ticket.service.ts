import { Injectable, inject, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpParams } from '@angular/common/http';
import { signal } from '@angular/core';
interface Filter {
  status?: string;
  priority?: string;
}
interface TicketStruct {
  _id: string;
  customerName: string;
  customerEmail: string;
  subject: string;
  message: string;
  status: 'open' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
}
interface addTicketStruct {
  customerName: string;
  customerEmail: string;
  subject: string;
  message: string;
  status: 'open' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}
interface updatePayload {
  subject: string;
  message: string;
  status: 'open' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
}
@Injectable({
  providedIn: 'root',
})
export class TicketService {
  http = inject(HttpClient);
  selectedTicket = signal<TicketStruct | null>(null);
  ticketList = signal<TicketStruct[]>([]);

  totalTickets = computed(() => this.ticketList().length);

  openTickets = computed(
    () => this.ticketList().filter((ticket) => ticket.status === 'open').length,
  );

  inProgressTicket = computed(
    () => this.ticketList().filter((ticket) => ticket.status === 'in-progress').length,
  );

  resolvedTickets = computed(
    () => this.ticketList().filter((ticket) => ticket.status === 'resolved').length,
  );
  getTickets(status: string, priority: string) {
    let params = new HttpParams();
    if (status) {
      params = params.set('status', status);
    }
    if (priority) {
      params = params.set('priority', priority);
    }
    const result = this.http.get<any>('http://localhost:5050/api/tickets', { params });
    return result;
  }
  getAllTickets() {
    return this.http.get<any>('http://localhost:5050/api/tickets');
  }

  getOneTicket(id: string) {
    return this.http.get<any>(`http://localhost:5050/api/tickets/${id}`);
  }
  updateTicket(id: string, updatedTicket: updatePayload) {
    return this.http.put<any>(`http://localhost:5050/api/tickets/${id}`, updatedTicket);
  }
  postTicket(ticketToAdd: addTicketStruct) {
    ticketToAdd.createdAt = new Date();

    return this.http.post<any>(`http://localhost:5050/api/tickets/`, ticketToAdd);
  }
  deleteTicket(id: string) {
    console.log('At delete service: ', id);
    return this.http.delete<any>(`http://localhost:5050/api/tickets/${id}`);
  }
}
