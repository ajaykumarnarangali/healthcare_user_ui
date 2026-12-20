import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface NotificationState {
    notificationCount: number;
}

const initialState: NotificationState = {
    notificationCount: 0
};

const notificationSlice = createSlice({
    name: "notification",
    initialState,
    reducers: {
        incrementNotificationCount: (state) => {
            state.notificationCount += 1;
        },

        setNotificationCount: (state, action: PayloadAction<number>) => {
            state.notificationCount = action.payload;
        }
    }
});

export const { incrementNotificationCount, setNotificationCount } = notificationSlice.actions;
export default notificationSlice.reducer;