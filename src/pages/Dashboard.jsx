import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import DateFilter from "../components/DateFilter";
import StatBlock from "../components/StatBlock";
import OccupancyChart from "../components/charts/OccupancyChart";
import { fetchOverview, setDateRange } from "../redux/features/overview/overviewSlice";
import { formatDwell } from "../lib/overview";
import DemographicsChart from "../components/charts/DemographicsChart";
import DemographicsDonut from "../components/charts/DemographicsDonut";
import maleIcon from "../assets/icons/male.svg";
import femaleIcon from "../assets/icons/female.svg";
import LoadingOverlay from "../components/LoadingOverlay";
const Card = ({ className = "", children }) => (
  <section className={`min-w-0 rounded-xl bg-white p-4 sm:p-5 ${className}`}>{children}</section>
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const site = useSelector((s) =>
    s.sites.items.find((x) => x.siteId === s.sites.selectedSiteId)
  );
  const { dateRange, status, error, data } = useSelector((s) => s.overview);
  const loading = status === "loading";
  useEffect(() => {
    if (!site) return;
    dispatch(fetchOverview({ site, daysAgo: dateRange === "Yesterday" ? 1 : 0 }));
  }, [dispatch, site, dateRange]);

  const dayName = dateRange === "Yesterday" ? "Yesterday’s" : "Today’s";

  return (
    <div className="relative min-h-[50vh]">
      <div className="space-y-6">
      <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="text-[20px] font-semibold text-slate-900">Overview</h2>
        <DateFilter value={dateRange} onChange={(v) => dispatch(setDateRange(v))} />
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-red-700">
          {error}
        </p>
      )}

      {/* Occupancy */}
      <div className="space-y-3">
        <h3 className="text-[18px] font-semibold text-slate-900">Occupancy</h3>

        <div className="grid gap-3 lg:grid-cols-3">
          <Card className="flex flex-col gap-4 sm:flex-row sm:gap-5 lg:col-span-2">
            <StatBlock
              label="Live Occupancy"
              value={data ? data.live.value : "--"}
              trend={data?.live.trend}
              note={data?.live.note}
            />
            <span className="h-px w-full bg-slate-200 sm:h-auto sm:w-px" />
            <StatBlock
              label={`${dayName} Footfall`}
              value={data ? data.footfall.value.toLocaleString("en-US") : "--"}
              trend={data?.footfall.trend}
              note={data?.footfall.note}
            />
          </Card>

          <Card>
            <StatBlock
              label="Avg Dwell Time"
              value={data ? formatDwell(data.dwell.value) : "--"}
              trend={data?.dwell.trend}
              note={data?.dwell.note}
            />
          </Card>
        </div>

        <Card>
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-semibold text-slate-900">Overall Occupancy</h4>
            <span className="flex items-center gap-2 text-sm text-slate-500">
              <span className="h-2.5 w-2.5 rounded-full bg-teal-600" />
              Occupancy
            </span>
          </div>

          {data ? (
            <OccupancyChart data={data.occupancy.series} liveTime={data.occupancy.liveTime} />
          ) : (
            <div className="flex h-64 items-center justify-center text-sm text-slate-400">
              {loading ? "Loading..." : "No data"}
            </div>
          )}
        </Card>
      </div>


      {/* Demographics */}
<div className="space-y-3">
  <h3 className="text-[18px] font-semibold text-slate-900">Demographics</h3>

  <div className="grid gap-3 lg:grid-cols-3">
    <Card>
      <h4 className="mb-4 text-base font-semibold text-slate-900">Chart of Demographics</h4>
      {data?.demographics.split.length ? (
        <DemographicsDonut data={data.demographics.split} />
      ) : (
        <div className="flex h-48 items-center justify-center text-sm text-slate-400">
          {loading ? "Loading..." : "No data"}
        </div>
      )}
    </Card>

    <Card className="lg:col-span-2">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-base font-semibold text-slate-900">Demographics Analysis</h4>
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7fb3b0]" />
            Male
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#b2dfdb]" />
            Female
          </span>
        </div>
      </div>
      {data ? (
        <DemographicsChart data={data.demographics.series} />
      ) : (
        <div className="flex h-64 items-center justify-center text-sm text-slate-400">
          {loading ? "Loading..." : "No data"}
        </div>
      )}
    </Card>
  </div>
</div>
      </div>
      {loading && <LoadingOverlay message="Loading dashboard..." />}
    </div>
  );
};

export default Dashboard;
