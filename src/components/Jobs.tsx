import React from 'react'
import ClearIcon from '@mui/icons-material/Clear';
import Jobsinfos from './jobsinfos';
import { useDarkMode } from './Layout';

const Jobs = () => {
  const { darkMode } = useDarkMode();

  return (
    <>
      <div className="min-h-screen pt-[30px] bg-[#E9EDED] dark:bg-[#060a13] p-6 font-sans text-gray-900 dark:text-white transition-colors duration-300">
        <div className="mx-auto max-w-6xl">

          <header className="mb-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f172a] p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-semibold text-gray-700 dark:text-white">Recommended for you</h2>
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center gap-1 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#1e293b] px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
                  Remote only <ClearIcon sx={{ fontSize: 14 }} className="cursor-pointer" />
                </div>
                <div className="flex items-center gap-1 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#1e293b] px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
                  $100k+ USD <ClearIcon sx={{ fontSize: 14 }} className="cursor-pointer" />
                </div>
                <div className="flex items-center gap-1 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#1e293b] px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
                  Software Engineering <ClearIcon sx={{ fontSize: 14 }} className="cursor-pointer" />
                </div>
                <button className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline ml-2">
                  Clear all filters
                </button>
              </div>
            </div>
            <button className="rounded-full border border-blue-600 dark:border-blue-400 px-4 py-1 text-sm font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition">
              Post a free job
            </button>
          </header>

          <Jobsinfos />
        </div>
      </div>
    </>
  );
};

export default Jobs;