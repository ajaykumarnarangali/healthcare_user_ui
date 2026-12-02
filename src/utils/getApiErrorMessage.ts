import axios from "axios";

export function getApiErrorMessage(
    err: unknown,
    fallback = "Something went wrong. Please try again."
): string {
    if (axios.isAxiosError(err)) {
        if (!err.response) {
            return "Unable to connect to the server. Please check your connection and try again.";
        }

        const message = err.response.data?.message ?? fallback;
        const parts = message.split(":");

        return parts.length > 1
            ? parts.slice(1).join(":").trim()
            : message;
    }

    if (err instanceof Error) {
        const parts = err.message.split(":");
        console.log("error message", err.message);
        return parts.length > 1 ? parts.slice(1).join(":").trim() : err.message;
    }

    return fallback;
}