import { createSlice } from "@reduxjs/toolkit";

const MAX_ALERTS = 50;


const alertsSlice = createSlice({
    name: "alerts",
    initialState: { items: [], unread: 0 },
    reducers: {
        addAlert(state, action) {
            if (state.items.some((a) => a.id === action.payload.id)) return;
            state.items.unshift(action.payload); // newest first
            if (state.items.length > MAX_ALERTS) state.items.length = MAX_ALERTS;
            state.unread += 1;
        },
        markAllRead(state) {
            state.unread = 0;
        },
        clearAlerts(state) {
            state.items = [];
            state.unread = 0;
        },
    }
})

export const { addAlert, markAllRead, clearAlerts } = alertsSlice.actions;
export default alertsSlice.reducer;