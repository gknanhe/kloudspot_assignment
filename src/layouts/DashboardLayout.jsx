import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import AlertsDrawer from '../components/layout/AlertsDrawer';
import { Outlet } from 'react-router';
import useRealtime from '../hooks/useRealtime';
import { markAllRead } from '../redux/features/alerts/alertsSlice';

const DashboardLayout = () => {
  const dispatch = useDispatch();
  const { items, unread } = useSelector((s) => s.alerts);

  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 1024);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);

  useRealtime(); // connects the socket for every protected page

  const openAlerts = () => {
    setAlertsOpen(true);
    dispatch(markAllRead());
  };
  return (
    <div className="flex h-dvh overflow-hidden bg-[#f6f7f9]">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileNavOpen}
        onMobileClose={() => setMobileNavOpen(false)}
        onToggle={() => setCollapsed((c) => !c)}
      />
      {mobileNavOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onMenuClick={() => setMobileNavOpen(true)}
          onBellClick={openAlerts}
          hasUnread={unread > 0}
        />
          <main className="min-w-0 flex-1 overflow-y-auto px-4 pb-6 pt-5 sm:px-6 sm:pb-8 sm:pt-6">
            <Outlet />
          </main>
      </div>

      <AlertsDrawer open={alertsOpen} onClose={() => setAlertsOpen(false)} alerts={items} />

    </div>
  )
}

export default DashboardLayout
