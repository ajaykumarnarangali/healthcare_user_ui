import NotificationHeader from "../components/NotificationHeader";
import NotificationList from "../components/NotificationList";
import { useNotification } from "../hooks/useNotifications";
import PageStateHandler from "../../../components/PageStateHandler";

function NotificationManagement() {

    const {
        notifications,
        isFetching,
        fetchError,
        query,
        setQuery
    } = useNotification();

    const onMarkAllAsRead = () => { console.log("marked all as read"); }
    const onMarkAsRead = () => { console.log("marked all as read"); }
    return (
        <div className="w-full px-4 flex flex-col gap-4 py-6 max-w-2xl">
            <PageStateHandler isLoading={isFetching} error={fetchError}>
                <NotificationHeader
                    query={query}
                    setQuery={setQuery}
                    onMarkAllAsRead={onMarkAllAsRead}
                />
                <NotificationList
                    notifications={notifications}
                    onMarkAsRead={onMarkAsRead}
                />
            </PageStateHandler>
        </div>
    )
}

export default NotificationManagement