import { api } from "../../../services/api";
import type { NotificationQuery } from "../types/notification.type";

export async function getUserNotifications(
    query: NotificationQuery,
    signal: AbortSignal
) {
    const response = await api.get("/api/notifications", {
        params: query,
        signal,
    });

    return response.data;
}