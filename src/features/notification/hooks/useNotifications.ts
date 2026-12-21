import { useEffect, useState } from "react";
import type { Notification, NotificationQuery } from "../types/notification.type";
import { getUserNotifications } from "../services/notification.service";
import { useSearchParams } from "react-router-dom";
import { getApiErrorMessage } from "../../../utils/getApiErrorMessage";
import { socket } from "../../../utils/socket";


export function useNotification() {
    const [searchParams, setSearchParams] = useSearchParams();
    const loadInitQuery = (): NotificationQuery => {
        const status = searchParams.get("status");
        const validStatuses = ["ALL", "READ", "UNREAD"] as const;

        const initQuery: NotificationQuery = {
            page: searchParams.get("page") || "1",
            limit: searchParams.get("limit") || "10",
            status: validStatuses.includes(status as NotificationQuery["status"])
                ? (status as NotificationQuery["status"])
                : "ALL",
        };
        return initQuery;
    }

    const [query, setQuery] = useState<NotificationQuery>(loadInitQuery);
    const [hasNextPage, setHasNextPage] = useState<boolean>(false);

    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isFetching, setFetching] = useState<boolean>(true);
    const [fetchError, setFetchError] = useState<string | null>(null);

    async function getNotifications(query: NotificationQuery, signal: AbortSignal) {
        setFetching(true);
        setFetchError(null);
        try {
            const res = await getUserNotifications(query, signal);
            if (signal.aborted) return;

            if (res.data?.notifications && res.data?.pagination) {
                setNotifications(prev =>
                    Number(query.page) === 1
                        ? res.data.notifications
                        : [...prev, ...res.data.notifications]
                );
                setHasNextPage(res.data.pagination.hasNextPage ?? false)
            }
        } catch (error) {
            if (signal.aborted) return;
            setFetchError(getApiErrorMessage(error));
        } finally {
            if (!signal.aborted) {
                setFetching(false);
            }
        }
    }

    useEffect(() => {
        const handleNotification = (notification: Notification) => {
            setNotifications((prev) => {
                return [notification, ...prev]
            })
        };

        socket.on("notification", handleNotification);

        return () => {
            socket.off("notification", handleNotification);
        };
    }, [socket]);

    useEffect(() => {
        const controller = new AbortController();
        getNotifications(query, controller.signal);

        return () => controller.abort();
    }, [query]);

    useEffect(() => {
        const params = new URLSearchParams();

        params.set("page", query.page);
        params.set("limit", query.limit);
        params.set("status", query.status);

        if (params.toString() !== searchParams.toString()) {
            setSearchParams(params, { replace: true });
        }
    }, [query, searchParams, setSearchParams]);


    return {
        notifications,
        query,
        setQuery,
        hasNextPage,
        isFetching,
        fetchError,
    };
}