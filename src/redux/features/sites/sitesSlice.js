import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../../../services/api";

const STORAGE_KEY = "crowd-management-site-id";

function readSelectedSiteId() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export const fetchSites = createAsyncThunk(
  "sites/fetchSites",
  async (_, { getState, rejectWithValue }) => {
    try {
      const response = await apiRequest("/sites", {
        token: getState().auth.token,
      });
      const sites = Array.isArray(response)
        ? response
        : response?.data?.sites ?? response?.data ?? response?.sites;
      if (!Array.isArray(sites)) {
        throw new Error("The sites API returned an unexpected response.");
      }
      return sites;
    } catch (error) {
      return rejectWithValue(error.message || "Unable to load sites.");
    }
  },
  {
    condition: (_, { getState }) =>
      !["loading", "succeeded"].includes(getState().sites.status),
  },
);

const sitesSlice = createSlice({
  name: "sites",
  initialState: {
    items: [],
    selectedSiteId: readSelectedSiteId(),
    status: "idle",
    error: null,
  },
  reducers: {
    setSelectedSite(state, action) {
      state.selectedSiteId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSites.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchSites.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "succeeded";
        const currentSelectionExists = action.payload.some(
          (site) => site.siteId === state.selectedSiteId,
        );
        if (!currentSelectionExists) {
          state.selectedSiteId = action.payload[0]?.siteId ?? null;
        }
      })
      .addCase(fetchSites.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { setSelectedSite } = sitesSlice.actions;
export default sitesSlice.reducer;
