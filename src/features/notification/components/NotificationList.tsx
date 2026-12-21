import type { Notification } from "../types/notification.type";
import NotificationItem from "./NotificationItem";

interface NotificationListProps {
    notifications: Notification[]
    onMarkAsRead: () => void
}
function NotificationList({ notifications, onMarkAsRead }: NotificationListProps) {

    return (
        <div className="w-full">
            {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16">
                    <p className="text-text-muted text-sm">
                        No notifications found.
                    </p>
                </div>
            ) : (
                <div className="flex flex-col gap-3">
                    {notifications.map(notification => (
                        <NotificationItem
                            key={notification.id}
                            notification={notification}
                            onMarkAsRead={onMarkAsRead}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default NotificationList