import React, { useEffect } from "react";
import ShareIcon from "@mui/icons-material/Share";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import NearMeIcon from "@mui/icons-material/NearMe";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import { InfoJobById } from "../features/job";
import type { AppDispatch } from "../store/store";
import { useDarkMode } from "./Layout";

const Infojob = () => {
  const { id } = useParams();
  const { darkMode } = useDarkMode();
  const dataJobById = useSelector((state: any) => state.slice.dataJobById);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(InfoJobById(id));
  }, [id]);

  return (
    <div>
      <main className="w-full max-w-[800px] rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f172a] shadow-sm overflow-hidden transition-colors duration-300">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {dataJobById?.companyName}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {dataJobById?.title}
              </p>
            </div>
            <div className="flex gap-3 text-gray-400 dark:text-gray-500">
              <ShareIcon className="cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition" />
              <MoreHorizIcon className="cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition" />
            </div>
          </div>

          <div className="flex gap-3 mt-5 flex-wrap">
            <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs rounded-full">
              {dataJobById?.employmentType}
            </span>
            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
              {dataJobById?.experienceLevel}
            </span>
            <span className="px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs rounded-full">
              {dataJobById?.location}
            </span>
          </div>

          <div className="mt-6 text-sm text-gray-700 dark:text-gray-300 leading-relaxed space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
              About the job
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {dataJobById?.description}
            </p>
          </div>

          <div className="mt-6 bg-gray-50 dark:bg-[#1e293b] p-4 rounded-xl border border-gray-100 dark:border-gray-700">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-semibold text-gray-900 dark:text-white">Title:</span>{" "}
              {dataJobById?.title}
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
              <span className="font-semibold text-gray-900 dark:text-white">Location:</span>{" "}
              {dataJobById?.location}
            </p>
          </div>

          <div className="mt-6 border-t border-gray-100 dark:border-gray-700 pt-6">
            <div className="flex justify-between items-center">
              <div className="flex gap-3 items-center">
                <div className="h-12 w-12 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 flex items-center justify-center rounded-xl">
                  <NearMeIcon className="text-blue-700 dark:text-blue-400" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Innovate Platforms</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">84,503 followers</p>
                </div>
              </div>
              <button className="rounded-full border border-blue-600 dark:border-blue-400 px-5 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition">
                Follow
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Infojob;