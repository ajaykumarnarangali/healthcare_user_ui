import NotificationHeader from "../components/NotificationHeader";
import NotificationList from "../components/NotificationList";
import { useNotification } from "../hooks/useNotifications";

function NotificationManagement() {

    const { notifications, query, setQuery } = useNotification();

    const onMarkAllAsRead = () => { console.log("marked all as read"); }
    const onMarkAsRead = () => { console.log("marked all as read"); }
    return (
        <div>
            <NotificationHeader
                query={query}
                setQuery={setQuery}
                onMarkAllAsRead={onMarkAllAsRead}
            />
            <NotificationList
                notifications={notifications}
                onMarkAsRead={onMarkAsRead}
            />
        </div>
    )
}

export default NotificationManagement