import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authSlice";
import sitesReducer, { setSelectedSite } from "./features/sites/sitesSlice";
import overviewReducer from "./features/overview/overviewSlice";
import alertsReducer from "./features/alerts/alertsSlice";
import entriesReducer from "./features/entries/entriesSlice";

const listenerMiddleware = createListenerMiddleware();
listenerMiddleware.startListening({
  actionCreator: setSelectedSite,
  effect: ({ payload }) => {
    if (payload) localStorage.setItem("crowd-management-site-id", payload);
    else localStorage.removeItem("crowd-management-site-id");
  },
});

export const store = configureStore({
  reducer: {
    auth: authReducer, 
    sites: sitesReducer, 
    overview: overviewReducer, 
    alerts: alertsReducer, 
    entries: entriesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});
