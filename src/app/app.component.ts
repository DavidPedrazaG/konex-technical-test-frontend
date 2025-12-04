import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ToastContainerComponent } from './ui/shared/toast-container/toast-container.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, ToastContainerComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  host: { 'ngSkipHydration': 'true' }
})
export class AppComponent implements OnInit {
  title = 'Konex Pharmacy';
  items: any[] = [];

  constructor() {}

  ngOnInit() {
    this.items = [
      { label: 'Medicamentos', icon: 'bi bi-pill', routerLink: ['/medicines'] },
      { label: 'Ventas', icon: 'bi bi-cart', routerLink: ['/sales'] }
    ];
  }

  private clearMessages(): void {
    // no-op for now; using toast notifications for messages
  }
}
