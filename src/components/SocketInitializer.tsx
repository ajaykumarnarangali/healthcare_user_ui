import { useEffect, type ReactNode } from "react";
import { useAppSelector } from "../hooks/userAppSelector";
import { socket } from "../utils/socket";
import { useAppDispatch } from "../hooks/useAppDispatch ";
import { incrementNotificationCount } from "../store/slices";

interface SocketInitializerProps {
    children: ReactNode;
}

function SocketInitializer({ children }: SocketInitializerProps) {

    const auth = useAppSelector((state) => state.auth);
    const accessToken = auth.accessToken;

    const dispatch = useAppDispatch();

    useEffect(() => {
        if (!accessToken) {
            return;
        }
        if (socket.connected) {
            return;
        }

        socket.auth = {
            token: accessToken
        };
        socket.connect();
        console.log("socket connection established");

        socket.on("notification_increment", () => {
            dispatch(incrementNotificationCount());
        });

        return () => {
            socket.off("notification_increment");

            if (!socket.connected) {
                socket.disconnect();
                console.log("socket disconnected");
            }
        };
    }, [accessToken]);

    return <>{children}</>;
}

export default SocketInitializer;