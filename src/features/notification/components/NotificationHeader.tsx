import { useAppSelector } from "../../../hooks/userAppSelector";
import type { NotificationQuery } from "../types/notification.type";

interface NotificationHeaderProps {
    query: NotificationQuery;
    setQuery: React.Dispatch<React.SetStateAction<NotificationQuery>>;
    onMarkAllAsRead: () => void;
}

function NotificationHeader({
    query,
    setQuery,
    onMarkAllAsRead,
}: NotificationHeaderProps) {

    const { notificationCount } = useAppSelector(
        (state) => state.notification
    );

    const activeTab = query.status;

    const handleTabChange = (status: NotificationQuery["status"]) => {
        setQuery(prev => ({
            ...prev,
            status,
            page: "1",
        }));
    };

    return (
        <div className="w-full flex items-center justify-between">
            <div className="flex items-center rounded-lg border border-border overflow-hidden">
                <button
                    onClick={() => handleTabChange("ALL")}
                    className={`px-4 py-2 text-sm font-medium ${activeTab === "ALL"
                            ? "bg-primary text-white border-primary"
                            : "text-text-muted"
                        }`}
                >
                    All
                </button>

                <button
                    onClick={() => handleTabChange("UNREAD")}
                    className={`px-3 py-2 text-sm font-medium ${activeTab === "UNREAD"
                            ? "bg-primary text-white border-primary"
                            : "text-text-muted"
                        }`}
                >
                    Unread
                    <span className="ml-1">({notificationCount})</span>
                </button>
            </div>

            <button
                onClick={onMarkAllAsRead}
                disabled={notificationCount === 0}
                className="text-primary text-sm font-medium hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Mark all as read
            </button>
        </div>
    );
}

export default NotificationHeader;
