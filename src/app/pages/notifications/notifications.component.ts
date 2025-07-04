import { Component, OnInit } from '@angular/core';
import { ApiService, Notification } from '../../services/api.service';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss']
})
export class NotificationsComponent implements OnInit {
  notifications: Notification[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getNotifications().subscribe({
      next: (response) => {
        if (response && response.data) {
          this.notifications = response.data;
        }
      },
      error: (err) => {
        console.error('Erreur lors du chargement des notifications:', err);
      }
    });
  }

  // Add your notifications logic here

  /**
   * Handle notification click
   */
  onNotificationClick(notification: any): void {
    console.log('Notification clicked:', notification);
    // Add your notification click logic here
  }

  /**
   * Get notification type for display
   */
  getNotificationType(notification: any): string {
    // Simple logic to determine notification type based on title
    if (notification.title.toLowerCase().includes('welcome')) {
      return 'Welcome';
    } else if (notification.title.toLowerCase().includes('profile')) {
      return 'Profile';
    } else if (notification.title.toLowerCase().includes('message')) {
      return 'Message';
    }
    return 'General';
  }

  /**
   * Get CSS class for notification type
   */
  getNotificationTypeClass(notification: any): string {
    const type = this.getNotificationType(notification);
    switch (type.toLowerCase()) {
      case 'welcome':
        return 'type-welcome';
      case 'profile':
        return 'type-profile';
      case 'message':
        return 'type-message';
      default:
        return 'type-general';
    }
  }

  /**
   * Format date for display
   */
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  }
}
