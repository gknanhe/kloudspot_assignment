import { Bell, ChevronDown, MapPin, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSites,
  setSelectedSite,
} from "../../redux/features/sites/sitesSlice";
import SiteSelect from "./SiteSelect";

const Topbar = ({ onBellClick, hasUnread }) => {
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
    <header className="flex h-16 shrink-0 items-center justify-between bg-white px-6">
      
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-semibold text-slate-800">
          Crowd Solutions
        </h1>
        <span className="h-8 w-px bg-slate-300" />
        <SiteSelect
          sites={sites}
          value={selectedSiteId || ""}
          onChange={(id) => dispatch(setSelectedSite(id))}
          loading={status === "loading"}
        />
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          {[
            { code: "en", label: "En" },
            { code: "ar", label: "ع" },
          ].map(({ code, label }) => (
            <button
              key={code}
              onClick={() => setLang(code)}
              aria-pressed={lang === code}
              className={`flex h-10 w-10 items-center justify-center rounded-full text-base ${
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
          <Bell className="h-7 w-7" />
          {hasUnread && (
            <span className="absolute right-1 top-0.5 h-2.5 w-2.5 rounded-full bg-red-500" />
          )}
        </button>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-300 text-slate-600">
          <User className="h-6 w-6" />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
