export interface Notification {
    id: string;
    recipientId: string;
    title: string;
    content: string;
    notificationType: string;
    isRead: boolean;
    createdAt: Date;
}

export interface NotificationQuery {
    page: string,
    limit: string,
    status: 'ALL' | 'UNREAD' | 'READ'
}