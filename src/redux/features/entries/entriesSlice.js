import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../../../services/api";
import { getRange } from "../../../lib/dateRange";
import { setSelectedSite } from "../sites/sitesSlice";
import { setDateRange } from "../overview/overviewSlice";

export const PAGE_SIZE = 10;

export const fetchEntries = createAsyncThunk(
  "entries/fetchEntries",
  async ({ site, daysAgo = 0, page = 1 }, { getState, rejectWithValue }) => {
    try {
      const { fromUtc, toUtc } = getRange(daysAgo, site.timezone);
      const res = await apiRequest("/analytics/entry-exit", {
        method: "POST",
        token: getState().auth.token,
        body: {
          siteId: site.siteId,
          fromUtc,
          toUtc,
          pageSize: PAGE_SIZE,
          pageNumber: page,
        },
      });
      return {
        records: res.records ?? [],
        totalPages: res.totalPages ?? 1,
        totalRecords: res.totalRecords ?? 0,
      };
    } catch (error) {
      return rejectWithValue(error.message || "Unable to load entries.");
    }
  },
);

const entriesSlice = createSlice({
  name: "entries",
  initialState: {
    items: [],
    page: 1,
    totalPages: 1,
    totalRecords: 0,
    status: "idle",
    error: null,
    requestId: null, // ignore responses from outdated requests
  },
  reducers: {
    setPage(state, action) {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Changing the site or the date starts again from page 1
      .addCase(setSelectedSite, (state) => {
        state.page = 1;
      })
      .addCase(setDateRange, (state) => {
        state.page = 1;
      })
      .addCase(fetchEntries.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        state.requestId = action.meta.requestId;
      })
      .addCase(fetchEntries.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;
        state.status = "succeeded";
        state.items = action.payload.records;
        state.totalPages = action.payload.totalPages;
        state.totalRecords = action.payload.totalRecords;
      })
      .addCase(fetchEntries.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { setPage } = entriesSlice.actions;
export default entriesSlice.reducer;