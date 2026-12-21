import { NOTIFICATION_UI_CONFIG } from "../constants/notification.constant";
import { type Notification } from "../types/notification.type";

interface NotificationItemProps {
    notification: Notification;
    onMarkAsRead: (notificationId: string) => void;
}

const NotificationItem = ({
    notification,
    onMarkAsRead,
}: NotificationItemProps) => {

    const config =
        NOTIFICATION_UI_CONFIG[
        notification.notificationType as keyof typeof NOTIFICATION_UI_CONFIG
        ] ?? NOTIFICATION_UI_CONFIG['DEFAULT'];

    const Icon = config.icon;
    const isUnread = !notification.isRead;

    return (
        <div
            onClick={() => onMarkAsRead(notification.id)}
            className={`
                w-full flex min-h-20 items-center gap-4
                rounded-xl border p-4 cursor-pointer
                text-left transition-all duration-200
                hover:bg-blue-50/50 hover:border-blue-200
                hover:shadow-sm
                ${isUnread
                    ? "border-[#cbd8e6] bg-white shadow-sm"
                    : "border-gray-200 bg-white"
                }
            `}
        >
            {/* Notification Icon */}
            <div
                className={`
                    flex h-8 w-8 shrink-0 items-center
                    justify-center rounded-lg
                    ${config.background}
                `}
            >
                <Icon
                    size={13}
                    className={config.color}
                />
            </div>

            {/* Notification Content */}
            <div className="min-w-0 flex-1">
                <h3
                    className={`
                        text-sm
                        ${isUnread
                            ? "font-semibold text-gray-900"
                            : "font-medium text-gray-700"
                        }
                    `}
                >
                    {notification.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                    {notification.content}
                </p>
            </div>

            {/* Time and Unread Indicator */}
            <div className="flex shrink-0 items-center gap-4">
                {/* <span className="whitespace-nowrap text-xs text-gray-400">
                    {notification.createdAt.toISOString()}
                </span> */}

                {isUnread && (
                    <span className="h-2 w-2 rounded-full bg-[#24549a]" />
                )}
            </div>
        </div>
    );
};

export default NotificationItem;
