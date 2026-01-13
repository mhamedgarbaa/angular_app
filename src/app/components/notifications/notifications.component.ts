import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Notification, NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="notifications-container">
      <div 
        *ngFor="let notification of notifications" 
        class="notification alert alert-{{ getBootstrapClass(notification.type) }} alert-dismissible fade show"
        [class.slide-in]="true">
        <div class="d-flex align-items-start">
          <i class="fas fa-{{ getIcon(notification.type) }} me-2 mt-1"></i>
          <div class="flex-grow-1">
            <h6 class="alert-heading mb-1">{{ notification.title }}</h6>
            <p class="mb-0">{{ notification.message }}</p>
          </div>
          <button 
            type="button" 
            class="btn-close" 
            (click)="removeNotification(notification.id)">
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .notifications-container {
      position: fixed;
      top: 80px;
      right: 20px;
      z-index: 9999;
      width: 350px;
    }
    
    .notification {
      margin-bottom: 10px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      border-radius: 10px;
      border: none;
    }
    
    .slide-in {
      animation: slideIn 0.3s ease-out;
    }
    
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @media (max-width: 768px) {
      .notifications-container {
        left: 20px;
        right: 20px;
        width: auto;
      }
    }
  `]
})
export class NotificationsComponent implements OnInit {
  notifications: Notification[] = [];

  constructor(private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.notificationService.getNotifications().subscribe(
      (notifications: Notification[]) => this.notifications = notifications
    );
  }

  removeNotification(id: string): void {
    this.notificationService.removeNotification(id);
  }

  getBootstrapClass(type: string): string {
    switch (type) {
      case 'success': return 'success';
      case 'error': return 'danger';
      case 'warning': return 'warning';
      case 'info': return 'info';
      default: return 'info';
    }
  }

  getIcon(type: string): string {
    switch (type) {
      case 'success': return 'check-circle';
      case 'error': return 'exclamation-circle';
      case 'warning': return 'exclamation-triangle';
      case 'info': return 'info-circle';
      default: return 'info-circle';
    }
  }
}