import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../../../services/api";
import { HOUR, buildDemographics, buildOccupancy, change } from "../../../lib/overview";
import { getRange } from "../../../lib/dateRange";

// Adjust here if your apiRequest wants a different shape (e.g. JSON.stringify(body))
const post = (path, body, token) =>
    apiRequest(path, { method: "POST", body, token });

export const fetchOverview = createAsyncThunk(
    "overview/fetchOverview",
    async ({ site, daysAgo = 0 }, { getState, rejectWithValue }) => {
        try {
            const token = getState().auth.token;
            const now = Date.now();
            const label = daysAgo === 0 ? "yesterday" : "the previous day";

            const cur = getRange(daysAgo, site.timezone);
            const prev = getRange(daysAgo + 1, site.timezone);

            // Like-for-like comparison: if the day isn't over, compare the same time window
            const curTo = Math.min(cur.toUtc, now);
            const prevTo = prev.toUtc; // compare against the full previous day

            const body = (from, to) => ({ siteId: site.siteId, fromUtc: from, toUtc: to });

            const [occ, occPrev, foot, footPrev, dwell, dwellPrev, demo] = await Promise.all([
                post("/analytics/occupancy", body(cur.fromUtc, cur.toUtc), token),
                post("/analytics/occupancy", body(prev.fromUtc, prev.toUtc), token),
                post("/analytics/footfall", body(cur.fromUtc, curTo), token),
                post("/analytics/footfall", body(prev.fromUtc, prevTo), token),
                post("/analytics/dwell", body(cur.fromUtc, curTo), token),
                post("/analytics/dwell", body(prev.fromUtc, prevTo), token),
                post("/analytics/demographics", body(cur.fromUtc, cur.toUtc), token),
            ]);

            const occupancy = buildOccupancy(occ.buckets, now);
            const last =
                occupancy.liveBucket ?? [...occ.buckets].reverse().find((b) => b.avg > 0);
            const liveValue = last ? Math.round(last.avg) : 0;
            const prevBucket = last && occPrev.buckets.find((b) => b.utc === last.utc - 24 * HOUR);

            return {
                occupancy,
                live: { value: liveValue, ...change(liveValue, prevBucket?.avg, label) },
                footfall: { value: foot.footfall, ...change(foot.footfall, footPrev.footfall, label) },
                dwell: {
                    value: dwell.avgDwellMinutes,
                    ...change(dwell.avgDwellMinutes, dwellPrev.avgDwellMinutes, label),
                },
                demographics: buildDemographics(demo.buckets, now),
            };
        } catch (error) {
            return rejectWithValue(error.message || "Unable to load analytics.");
        }
    },
);

const overviewSlice = createSlice({
    name: "overview",
    initialState: {
        dateRange: "Today", // "Today" | "Yesterday"
        data: null,
        status: "idle",
        error: null,
        requestId: null, // ignore responses from outdated requests
    },
    reducers: {
        setDateRange(state, action) {
            state.dateRange = action.payload;
        },
        setLiveOccupancy(state, action) {
            if (!state.data || state.dateRange !== "Today") return;

            const { siteOccupancy, genderCount } = action.payload;
            if (typeof siteOccupancy === "number") {
                state.data.live.value = siteOccupancy;
                const currentPoint = state.data.occupancy.series.find(
                    (point) => point.time === state.data.occupancy.liveTime,
                );
                if (currentPoint) currentPoint.occupancy = siteOccupancy;
                if (state.data.occupancy.liveBucket) {
                    state.data.occupancy.liveBucket.avg = siteOccupancy;
                }
            }

            if (typeof genderCount?.male === "number" && typeof genderCount?.female === "number") {
                const total = genderCount.male + genderCount.female;
                const malePercentage = total ? Math.round((genderCount.male / total) * 100) : 0;
                const maleColor = state.data.demographics.split.find((item) => item.name === "Male")?.color ?? "#7fb3b0";
                const femaleColor = state.data.demographics.split.find((item) => item.name === "Female")?.color ?? "#b2dfdb";

                state.data.demographics.split = [
                    { name: "Male", value: malePercentage, color: maleColor },
                    { name: "Female", value: total ? 100 - malePercentage : 0, color: femaleColor },
                ];
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchOverview.pending, (state, action) => {
                state.status = "loading";
                state.error = null;
                state.requestId = action.meta.requestId;
            })
            .addCase(fetchOverview.fulfilled, (state, action) => {
                if (state.requestId !== action.meta.requestId) return;
                state.status = "succeeded";
                state.data = action.payload;
            })
            .addCase(fetchOverview.rejected, (state, action) => {
                if (state.requestId !== action.meta.requestId) return;
                state.status = "failed";
                state.error = action.payload || action.error.message;
            });
    },
});

export const { setDateRange, setLiveOccupancy } = overviewSlice.actions;
export default overviewSlice.reducer;
