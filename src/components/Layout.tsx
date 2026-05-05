import React, { useEffect, useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import logo from "../images/Container (18).png";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useDispatch, useSelector } from "react-redux";
import { GetUserDirectory, GetUserMe, GetUserConnection } from "../features/user";
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import ChatIcon from "@mui/icons-material/Chat";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PersonIcon from "@mui/icons-material/Person";
import { GetNotificationByUser, GetNotificationPaned } from "../features/notifications";
import { GetConversations } from "../features/messaging";
import type { AppDispatch } from "../store/store";

export function useDarkMode() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggle = () => {
    setDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("darkMode", String(next));
      return next;
    });
  };

  return { darkMode, toggle };
}

const Layout = () => {
  const dispatch = useDispatch<AppDispatch>();
  const dataP = useSelector((state: any) => state.slice.dataP);
  const dataUMe = useSelector((state: any) => state.slice.dataUMe);
  const dataNotif = useSelector((state: any) => state.slice.dataNotif);
  const dataNotifPaned = useSelector((state: any) => state.slice.dataNotifPaned);
  const dataConversations = useSelector((state: any) => state.slice.dataConversations);
  const dataConnection = useSelector((state: any) => state.slice.dataConnection);
  const location = useLocation();

  const { darkMode, toggle } = useDarkMode();

  const hasNotif = dataNotif?.length > 0 || dataNotifPaned?.items?.length > 0;
  const hasPendingConnections = dataConnection?.some(
    (c: any) => c.status === "pending" && c.addresseeId === dataUMe?.id
  );
  const hasUnreadMessages = dataConversations?.some(
    (conv: any) => conv.unreadCount > 0
  );

  useEffect(() => {
    dispatch(GetUserDirectory());
    dispatch(GetUserMe());
  }, [dispatch]);

  useEffect(() => {
    if (dataUMe?.id) {
      dispatch(GetNotificationPaned(dataUMe.id));
      dispatch(GetNotificationByUser(dataUMe.id));
      dispatch(GetUserConnection());
      dispatch(GetConversations());
    }
  }, [dataUMe?.id, dispatch]);

  const isOnNotifications = location.pathname === "/layout/notifications";
  const isOnMessaging = location.pathname === "/layout/messaging";
  const isOnNetwork = location.pathname === "/layout/network";
  const isActive = (path: string) => location.pathname === path;

  const linkClass = (path: string) =>
    `flex flex-col items-center gap-0.5 text-xs font-medium transition-all px-2 py-1 rounded-lg ${
      isActive(path)
        ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
        : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5"
    }`;

  return (
    <div className="bg-[#f3f2ef] dark:bg-[#0f172a] text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300">
      
      <nav className="flex fixed w-full top-0 z-10 justify-between items-center px-[200px] py-2 bg-white dark:bg-[#0f172a]/95 border-b border-gray-200 dark:border-white/10 shadow-sm dark:shadow-black/30 backdrop-blur-md">
        
        <div className="flex dark:bg-gray-800 gap-4 items-center">
          <img src={logo} />
          <input
            placeholder="Search"
            type="search"
            className="px-3 py-1.5 rounded-lg text-sm outline-none w-[180px] bg-[#eef3f8] dark:bg-[#1e293b] border border-[#dce6f0] dark:border-white/10 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
          />
        </div>

        <div className="flex gap-1 items-center">

          <Link className={linkClass("/layout")} to="/layout">
            <HomeIcon sx={{ fontSize: 22 }} />
            Home
          </Link>

          <Link className={linkClass("/layout/network")} to="/layout/network">
            <div className="relative">
              {hasPendingConnections && !isOnNetwork && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
              <PeopleIcon sx={{ fontSize: 22 }} />
            </div>
            Network
          </Link>

          <Link className={linkClass("/layout/jobs")} to="/layout/jobs">
            <WorkIcon sx={{ fontSize: 22 }} />
            Jobs
          </Link>

          <Link className={linkClass("/layout/messaging")} to="/layout/messaging">
            <div className="relative">
              {hasUnreadMessages && !isOnMessaging && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
              <ChatIcon sx={{ fontSize: 22 }} />
            </div>
            Messaging
          </Link>

          <Link className={linkClass("/layout/notifications")} to="/layout/notifications">
            <div className="relative">
              {hasNotif && !isOnNotifications && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
              <NotificationsIcon sx={{ fontSize: 22 }} />
            </div>
            Notifications
          </Link>

          <Link className={linkClass("/layout/ai")} to="/layout/ai">
            <AutoAwesomeIcon sx={{ fontSize: 22 }} />
            AI
          </Link>

          <Link
            className={linkClass(`/layout/profile/${dataP?.user?.id}`)}
            to={`/layout/profile/${dataP?.user?.id}`}
          >
            <PersonIcon sx={{ fontSize: 22 }} />
            Profile
          </Link>

          {/* Dark mode toggle */}
          <button
            onClick={toggle}
            className="ml-2 p-2 rounded-full border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/8 hover:bg-gray-100 dark:hover:bg-white/15 transition-colors cursor-pointer flex items-center justify-center"
          >
            {darkMode
              ? <LightModeIcon sx={{ fontSize: 18, color: "#fbbf24" }} />
              : <DarkModeIcon sx={{ fontSize: 18, color: "#64748b" }} />
            }
          </button>
        </div>
      </nav>

      <div className="pt-[60px]">
        <Outlet context={{ darkMode }} />
      </div>
    </div>
  );
};

export default Layout;