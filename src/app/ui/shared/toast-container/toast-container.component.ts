import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Notification } from '../../../application/services/notification.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container position-fixed bottom-0 end-0 p-3">
      <div *ngFor="let notification of notifications" 
           [class]="'toast show ' + (notification.type === 'success' ? 'bg-success' : 
                                      notification.type === 'error' ? 'bg-danger' : 
                                      notification.type === 'warning' ? 'bg-warning' : 'bg-info')"
           role="alert" 
           aria-live="assertive" 
           aria-atomic="true">
        <div class="toast-body text-white d-flex justify-content-between align-items-center">
          <span>{{ notification.message }}</span>
          <button type="button" class="btn-close btn-close-white" (click)="removeNotification(notification.id)"></button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host ::ng-deep .toast {
      box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
      margin-bottom: 0.75rem;
      animation: slideIn 0.3s ease-out;
    }

    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `]
})
export class ToastContainerComponent implements OnInit, OnDestroy {
  notifications: Notification[] = [];
  private subscription!: Subscription;

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.subscription = this.notificationService.notifications.subscribe(
      (notifications: Notification[]) => {
        this.notifications = notifications;
      }
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  removeNotification(id: string): void {
    this.notificationService.remove(id);
  }
}
