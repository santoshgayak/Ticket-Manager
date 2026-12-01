import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TicketList } from './compnents/ticket-list/ticket-list';
import { Navbar } from './compnents/navbar/navbar';
import { DashboardSummary } from './compnents/dashboard-summary/dashboard-summary';
@Component({
  imports: [RouterOutlet, TicketList, Navbar, DashboardSummary],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}
