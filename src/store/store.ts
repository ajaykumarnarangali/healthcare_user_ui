import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import userReducer from "./slices/userSlice";
import notificationReducer from "./slices/notificationSlice";
import permissionReducer from "./slices/permissionSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        user: userReducer,
        permissions: permissionReducer,
        notification: notificationReducer
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;