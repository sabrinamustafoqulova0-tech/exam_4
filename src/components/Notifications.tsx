import React, { useEffect, useState } from "react";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import type { ItemDe } from "../features/counterSlice";
import {
  AddUserConnection,
  GetUserDirectory,
  GetUserMe,
} from "../features/user";
import {
  DeleteNotification,
  GetNotificationByUser,
  GetNotificationPaned,
  PatchNotification,
} from "../features/notifications";
import type { AppDispatch } from "../store/store";
import { useDarkMode } from "./Layout";

const Notification = () => {
  const { darkMode } = useDarkMode();

  const dispatch = useDispatch<AppDispatch>();
  const dataDe = useSelector((state: any) => state.slice.dataDe);
  const dataUMe = useSelector((state: any) => state.slice.dataUMe);
  const dataNotif = useSelector((state: any) => state.slice.dataNotif);
  const dataNotifPaned = useSelector(
    (state: any) => state.slice.dataNotifPaned,
  );

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "all" | "myPosts" | "mentions"
  >("all");

  useEffect(() => {
    dispatch(GetUserDirectory());
    dispatch(GetUserMe());
  }, [dispatch]);
  
  useEffect(() => {
    if (dataUMe?.id) {
      dispatch(GetNotificationPaned(dataUMe.id));
      dispatch(GetNotificationByUser(dataUMe.id));
    }
  }, [dataUMe?.id, dispatch]);

  return (
    <>
      <div className="min-h-screen pt-[30px] flex justify-between px-[200px] bg-gray-100 dark:bg-[#060a13] p-4 font-sans text-gray-900 dark:text-white transition-colors duration-300">
        
        <div className="max-w-[1128px] w-full flex gap-6">
          
          {/* LEFT */}
          <div className="flex-[2] flex flex-col bg-white dark:bg-[#0f172a] rounded-lg border border-gray-300 dark:border-gray-700 overflow-hidden shadow-sm">
            
            {/* TABS */}
            <div className="p-4 flex justify-between items-center border-b border-gray-100 dark:border-gray-700">
              <div className="flex gap-2">
                {["all", "myPosts", "mentions"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                      activeTab === tab
                        ? "bg-[#0a66c2] text-white"
                        : "border border-gray-500 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    {tab === "all"
                      ? "All"
                      : tab === "myPosts"
                      ? "My posts"
                      : "Mentions"}
                  </button>
                ))}
              </div>

              <button className="text-[#0a66c2] text-sm font-semibold hover:underline">
                Settings
              </button>
            </div>

            {/* PANED */}
            {(activeTab === "all" || activeTab === "mentions") && (
              <div>
                {dataNotifPaned?.items?.map((e: any) => (
                  <div

                    key={e.id}
                    className={`${e.isRead?"hidden":"block"} p-[20px] flex gap-3 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer`}
                  >
                  
                    <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center font-bold">
                      ER
                
                    </div>

                    <div className="flex-1">
                      <p className="text-sm text-gray-800 dark:text-gray-200">
                        <span className="font-bold">{e.title}</span>{" "}
                        {e.message}
                      </p>

                      {e.type === "like" ? (
                        <p className="text-red-500">liked your post</p>
                      ) : (
                        <p className="text-green-500">
                          wants to connect with you
                        </p>
                      )}

                      <div className={`${e.type=="connect"?"flex":"hidden"} gap-2 mt-3`}>
                        <button
                          onClick={() => dispatch(PatchNotification(e.id))}
                          className="px-4 py-1 bg-[#0a66c2] text-white rounded-full text-sm font-semibold hover:bg-[#004182]"
                        >
                          Accept
                        </button>

                        <button
                          onClick={() =>
                            dispatch(DeleteNotification(e.id))
                          }
                          className="px-4 py-1 border border-gray-500 dark:border-gray-600 text-gray-600 dark:text-gray-300 rounded-full text-sm font-semibold hover:bg-gray-200 dark:hover:bg-gray-700"
                        >
                          Ignore
                        </button>
                      </div>
                    </div>

                    <MoreHorizIcon className="text-gray-500 cursor-pointer" />
                  </div>
                ))}
              </div>
            )}

            {/* NOTIF */}
            {(activeTab === "all" || activeTab === "myPosts") && (
              <div>
                {dataNotif?.map((e: any) => (
                  <div
                    key={e.id}
                    className={`${e.isRead?"hidden":"block"}p-4 flex gap-3 border-b border-gray-100 p-[20px] dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer`}
                  >
                    <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center font-bold">
                      ER
                    </div>

                    <div className="flex-1">
                      <p className="text-sm text-gray-800 dark:text-gray-200">
                        <span className="font-bold">{e.title}</span>{" "}
                        {e.message}
                      </p>

                      {e.type === "like" ? (
                        <p className="text-red-500">liked your post</p>
                      ) : (
                        <p className="text-green-500">
                          wants to connect with you
                        </p>
                      )}

                      <div className={`${e.type=="like"?"hidden":"flex"} gap-2 mt-3`}>
                        <button
                          onClick={() => dispatch(PatchNotification(e.id))}
                          className="px-4 py-1 bg-[#0a66c2] text-white rounded-full text-sm font-semibold hover:bg-[#004182]"
                        >
                          Accept
                        </button>

                        <button
                          onClick={() =>
                            dispatch(DeleteNotification(e.id))
                          }
                          className="px-4 py-1 border border-gray-500 dark:border-gray-600 text-gray-600 dark:text-gray-300 rounded-full text-sm font-semibold hover:bg-gray-200 dark:hover:bg-gray-700"
                        >
                          Ignore
                        </button>
                      </div>
                    </div>

                    <MoreHorizIcon className="text-gray-500 cursor-pointer" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT */}
          <div className="flex-1 flex flex-col gap-4 max-w-[320px]">
            <section className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f172a] p-4 shadow-sm">
              
              <h2 className="mb-4 font-bold text-gray-700 dark:text-white">
                Users
              </h2>

              {dataDe?.slice(0, 3).map((u: ItemDe) => (
                <div
                  key={u.id}
                  onClick={() => navigate(`/layout/user/${u.id}`)}
                  className="flex gap-3 mb-4 border-b border-gray-200 dark:border-gray-700 pb-4 cursor-pointer"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {u.fullName}
                    </span>

                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Email: {u.userName}
                    </span>

                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Role: {u.role}
                    </span>

                    <button
                      onClick={(event) => {
                        dispatch(AddUserConnection(u.id));
                        event.stopPropagation();
                        setOpen(true);
                      }}
                      className="mt-4 px-4 py-1.5 rounded-full bg-white dark:bg-[#1e293b] dark:text-white border border-gray-300 dark:border-gray-600 flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <PersonAddIcon fontSize="small" />
                      Connect
                    </button>

                    <Snackbar
                      open={open}
                      autoHideDuration={3000}
                      onClose={() => setOpen(false)}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "right",
                      }}
                    >
                      <Alert
                        onClose={() => setOpen(false)}
                        severity="success"
                        variant="filled"
                        sx={{ width: "100%", backgroundColor: "blue" }}
                      >
                        Pending
                      </Alert>
                    </Snackbar>
                  </div>
                </div>
              ))}

              <Button
                onClick={() => navigate("/layout/network")}
                variant="contained"
                sx={{ borderRadius: "40px", marginLeft: "60px" }}
              >
                Show more ▾
              </Button>
            </section>
          </div>

        </div>
      </div>
    </>
  );
};

export default Notification;