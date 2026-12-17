import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import DateFilter from "../components/DateFilter";
import { fetchEntries, setPage } from "../redux/features/entries/entriesSlice";
import { setDateRange } from "../redux/features/overview/overviewSlice";
import { formatDwellHM, formatGender, formatLocalTime, initials } from "../lib/entries";
import Pagination from "../components/Pagination";

const CrowdEntries = () => {
  const dispatch = useDispatch();
  const site = useSelector((s) =>
    s.sites.items.find((x) => x.siteId === s.sites.selectedSiteId)
  );
  // The date filter is shared with the Overview page
  const dateRange = useSelector((s) => s.overview.dateRange);
  const { items, page, totalPages, totalRecords, status, error } = useSelector((s) => s.entries);
  const loading = status === "loading";

  useEffect(() => {
    if (!site) return;
    dispatch(fetchEntries({ site, daysAgo: dateRange === "Yesterday" ? 1 : 0, page }));
  }, [dispatch, site, dateRange, page]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="text-[20px] font-semibold text-slate-900">Crowd Entries</h2>
        <DateFilter value={dateRange} onChange={(v) => dispatch(setDateRange(v))} />
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700 sm:px-4">
          {error}
        </p>
      )}

      <div className={`space-y-3 lg:hidden ${loading ? "opacity-60" : ""}`}>
        {items.length === 0 ? (
          <div className="rounded-xl bg-white px-4 py-10 text-center text-sm text-slate-400">
            {loading ? "Loading entries..." : "No entries found."}
          </div>
        ) : (
          items.map((r) => (
            <article key={`${r.personId}-${r.entryUtc}`} className="min-w-0 rounded-xl bg-[#E8E8E8] border border-slate-200 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                  {initials(r.personName)}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-slate-900">{r.personName}</h3>
                  <p className="mt-0.5 text-xs text-slate-500">{formatGender(r.gender)}</p>
                </div>
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
                <div className="min-w-0">
                  <dt className="text-xs text-slate-500">Entry</dt>
                  <dd className="mt-1 truncate text-sm font-medium text-slate-800">{formatLocalTime(r.entryLocal)}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-slate-500">Exit</dt>
                  <dd className="mt-1 truncate text-sm font-medium text-slate-800">{formatLocalTime(r.exitLocal)}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-slate-500">Dwell</dt>
                  <dd className="mt-1 truncate text-sm font-medium text-slate-800">{formatDwellHM(r.dwellMinutes)}</dd>
                </div>
              </dl>
            </article>
          ))
        )}
      </div>

      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-slate-50 text-sm font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3.5 font-medium">Name</th>
                <th className="px-5 py-3.5 font-medium">Sex</th>
                <th className="px-5 py-3.5 font-medium">Entry</th>
                <th className="px-5 py-3.5 font-medium">Exit</th>
                <th className="px-5 py-3.5 font-medium">Dwell Time</th>
              </tr>
            </thead>
            <tbody className={`text-sm text-slate-600 transition-opacity ${loading ? "opacity-50" : ""}`}>
              {items.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-slate-400">
                    {loading ? "Loading..." : "No entries found."}
                  </td>
                </tr>
              )}
              {items.map((r) => (
                <tr key={`${r.personId}-${r.entryUtc}`} className="border-t border-slate-200">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                        {initials(r.personName)}
                      </span>
                      <span className="font-medium text-slate-800">{r.personName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">{formatGender(r.gender)}</td>
                  <td className="px-5 py-3">{formatLocalTime(r.entryLocal)}</td>
                  <td className="px-5 py-3">{formatLocalTime(r.exitLocal)}</td>
                  <td className="px-5 py-3">{formatDwellHM(r.dwellMinutes)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} onChange={(p) => dispatch(setPage(p))} />
      )}
      {totalRecords > 0 && (
        <p className="text-center text-sm text-slate-500">
          {totalRecords.toLocaleString("en-US")} entries
        </p>
      )}
    </div>
  );
};

export default CrowdEntries;
