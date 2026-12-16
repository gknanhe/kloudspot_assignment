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
  const [alertsOpen, setAlertsOpen] = useState(false);

  useRealtime(); // connects the socket for every protected page

  const openAlerts = () => {
    setAlertsOpen(true);
    dispatch(markAllRead());
  };
  return (
    <div className="flex h-screen bg-[#f6f7f9] ">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
        
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onBellClick={openAlerts} hasUnread={unread > 0} />
          <main className="flex-1 overflow-y-auto px-4 pb-6 pt-5 sm:px-6 sm:pb-8 sm:pt-6">
            <Outlet />
          </main>
      </div>

      <AlertsDrawer open={alertsOpen} onClose={() => setAlertsOpen(false)} alerts={items} />

    </div>
  )
}

export default DashboardLayout
