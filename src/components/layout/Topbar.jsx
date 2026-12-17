import { Menu, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSites,
  setSelectedSite,
} from "../../redux/features/sites/sitesSlice";
import SiteSelect from "./SiteSelect";
import bellIcon from "../../assets/icons/bell.svg";

const Topbar = ({ onMenuClick, onBellClick, hasUnread }) => {
  const dispatch = useDispatch();
  const [lang, setLang] = useState("en");
  const {
    items: sites,
    selectedSiteId,
    status,
    error,
  } = useSelector((state) => state.sites);

  useEffect(() => {
    dispatch(fetchSites());
  }, [dispatch]);

  return (
    <header className="flex min-h-16 shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-3 bg-white px-4 py-3 sm:px-6 lg:h-16 lg:flex-nowrap lg:py-0">
      <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-5 lg:flex-none lg:gap-6">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="shrink-0 rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="hidden shrink-0 text-lg font-semibold text-slate-800 sm:block sm:text-xl">
          Crowd Solutions
        </h1>
        <span className="hidden h-8 w-px bg-slate-300 sm:block" />
        <div className="min-w-0 flex-1 sm:flex-none">
          <SiteSelect
            sites={sites}
            value={selectedSiteId || ""}
            onChange={(id) => dispatch(setSelectedSite(id))}
            loading={status === "loading"}
          />
        </div>
      </div>
      <div className="ml-auto flex items-center gap-2 sm:gap-4 lg:gap-6">
        <div className="flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          {[
            { code: "en", label: "En" },
            { code: "ar", label: "ع" },
          ].map(({ code, label }) => (
            <button
              key={code}
              onClick={() => setLang(code)}
              aria-pressed={lang === code}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm sm:h-10 sm:w-10 sm:text-base ${
                lang === code ? "bg-[#2bb5a8] text-white" : "text-slate-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          onClick={onBellClick}
          aria-label={hasUnread ? "Open alerts, new alerts available" : "Open alerts"}
          className="relative p-1 text-slate-800"
        >
          <img src={bellIcon} alt="" className="h-6 w-6 sm:h-7 sm:w-7" />
          {hasUnread && (
            <span className="absolute right-1 top-0.5 h-2.5 w-2.5 rounded-full bg-red-500" />
          )}
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-300 text-slate-600 sm:h-11 sm:w-11">
          <User className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
