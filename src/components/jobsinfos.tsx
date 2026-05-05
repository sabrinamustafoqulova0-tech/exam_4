import React, { useEffect, useState } from "react";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import { useDispatch, useSelector } from "react-redux";
import { GetUserJob, GetUserJobSearch, InfoJobById } from "../features/job";
import { Outlet, useNavigate } from "react-router";
import type { AppDispatch } from "../store/store";
import { useDarkMode } from "./Layout";

const Jobsinfos = () => {
  const dataJ = useSelector((state: any) => state.slice.dataJ);
  const dataJobSearch = useSelector((state: any) => state.slice.dataJobSearch);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { darkMode } = useDarkMode();

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  const isSearching = title.trim() !== "" || location.trim() !== "";
  const jobsToShow = isSearching && dataJobSearch ? dataJobSearch : dataJ;

  useEffect(() => {
    dispatch(GetUserJob());
  }, [dispatch]);

  return (
    <>
      {/* SEARCH BAR */}
      <div className="flex gap-3 mt-[-15px] mb-[-5px] bg-white dark:bg-[#0f172a] border dark:border-gray-700 p-[30px] shadow-sm rounded-2xl transition-colors duration-300">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Search by title..."
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-[#1e293b] dark:text-white dark:placeholder-gray-400 rounded-lg w-full text-sm outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-700"
        />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location..."
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-[#1e293b] dark:text-white dark:placeholder-gray-400 rounded-lg w-full text-sm outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-700"
        />
        <button
          onClick={() => dispatch(GetUserJobSearch({ title, location }))}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition"
        >
          Search
        </button>
      </div>

      <div className="flex gap-6 mt-4 items-start">
        {/* JOB LIST */}
        <div className="w-[450px] h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f172a] shadow-sm transition-colors duration-300">
          <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-[#0f172a] sticky top-0 z-10">
            <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Most relevant
            </h3>
          </div>

          <div>
            {jobsToShow?.map((e: any) => (
              <div
                key={e.id}
                onClick={() => {
                  navigate(`/layout/jobs/${e.id}`);
                  dispatch(InfoJobById(e.id));
                }}
                className="flex gap-3 p-4 border-b border-gray-100 dark:border-gray-700 cursor-pointer hover:bg-[#0084ff0a] dark:hover:bg-white/5 transition"
              >
                <div className="h-12 w-12 flex items-center justify-center bg-blue-100 dark:bg-blue-900/30 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-500 dark:text-blue-300 text-xs font-bold">
                  {e.companyName?.charAt(0)}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-white hover:underline">
                    {e.companyName}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{e.organizationName}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">{e.location}</p>
                </div>
                <BookmarkBorderIcon className="text-gray-400 dark:text-gray-500" fontSize="small" />
              </div>
            ))}
          </div>
        </div>

        {/* JOB DETAIL */}
        <div className="flex-1 max-w-[800px]">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Jobsinfos;