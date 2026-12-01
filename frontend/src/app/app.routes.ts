import { Routes } from '@angular/router';
import { App } from './app';
import { AddTicket } from './compnents/add-ticket/add-ticket';
import { TicketList } from './compnents/ticket-list/ticket-list';

export const routes: Routes = [
  
  {
    path: 'ticket',
    component: TicketList,
  },
  {
    path: 'tickets/add',
    component: AddTicket,
  },
];
