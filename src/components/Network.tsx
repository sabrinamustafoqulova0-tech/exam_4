import React, { useEffect, useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import InfoIcon from "@mui/icons-material/Info";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import {
  AddUserConnection,
  DeleteserConnection,
  EditserConnection,
  GetUserConnection,
  GetUserDirectory,
} from "../features/user";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../store/store";
import { useDarkMode } from "./Layout";

const Network = () => {
  const { darkMode } = useDarkMode();

  const dataDe = useSelector((state: any) => state.slice.dataDe);
  const dataConnection = useSelector(
    (state: any) => state.slice.dataConnection,
  );

  const [open, setOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(GetUserDirectory());
    dispatch(GetUserConnection());
  }, [dispatch]);

  return (
    <>
      <div className="w-full min-h-screen bg-[#E9EDED] dark:bg-[#060a13] px-[200px] pt-[30px] flex gap-4 p-6 transition-colors duration-300">
        
        {/* LEFT */}
        <div className="flex-1 flex flex-col gap-4">
          
          {/* INVITATIONS */}
          <div className="bg-white dark:bg-[#0f172a] p-4 rounded-xl border border-gray-200 dark:border-gray-700">
            <span className="font-semibold text-gray-900 dark:text-white">
              Invitations
            </span>

            <div>
              {dataConnection?.map((e: any) => (
                <div
                  key={e.id}
                  className="flex mb-[20px] border-b border-gray-200 dark:border-gray-700 pb-[10px] justify-between items-center"
                >
                  <div className="flex items-center gap-3">
                    
                    <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-blue-200 text-white font-semibold">
                      {e?.otherUser?.imageUrl ? (
                        <img
                          className="w-full h-full object-cover"
                          src={
                            import.meta.env.VITE_API_IMAGES +
                            e?.otherUser?.imageUrl
                          }
                        />
                      ) : (
                        e?.otherUser?.fullName?.charAt(0).toUpperCase()
                      )}
                    </div>

                    <div>
                      <p className="font-medium text-sm text-gray-900 dark:text-white">
                        {e?.otherUser?.fullName}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {e.status}
                      </p>
                      <p className="text-xs text-gray-400">
                        {e.createdAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => dispatch(DeleteserConnection(e.id))}
                      className="text-red-500 text-sm flex items-center gap-1 hover:opacity-80"
                    >
                      Ignore <CloseIcon fontSize="small" />
                    </button>

                    <button
                      onClick={() => dispatch(EditserConnection(e.id))}
                      className="text-blue-600 text-sm flex items-center gap-1 hover:opacity-80"
                    >
                      Accept <CheckIcon fontSize="small" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PEOPLE */}
          <div className="bg-white dark:bg-[#0f172a] p-4 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col gap-4">
            
            <div className="flex justify-between flex-wrap items-center">
              <span className="font-semibold text-sm text-gray-900 dark:text-white">
                People you may know
              </span>
              <span className="text-blue-500 text-sm cursor-pointer">
                See all
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              {dataDe?.map((e: any) => (
                <div
                  key={e.id}
                  className="flex flex-col items-center w-[260px] p-5 rounded-2xl 
                  bg-[#E9EDED] dark:bg-[#1e293b] 
                  shadow-md hover:shadow-xl transition-all duration-300 
                  border border-gray-200 dark:border-gray-700"
                >
                  <div className="w-14 h-14 rounded-full bg-blue-400 flex items-center justify-center text-white text-lg font-bold">
                    {e.fullName?.charAt(0)}
                  </div>

                  <p className="mt-3 text-base font-semibold text-gray-800 dark:text-white">
                    {e.fullName}
                  </p>

                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center px-2">
                    {e.userName}
                  </p>

                  <button
                    onClick={() => {
                      dispatch(AddUserConnection(e.id));
                      setOpen(true);
                    }}
                    className="mt-4 cursor-pointer px-4 py-1.5 rounded-full 
                    bg-white dark:bg-[#0f172a] 
                    border border-gray-300 dark:border-gray-600 
                    text-sm font-medium flex items-center gap-2 
                    hover:bg-gray-50 dark:hover:bg-gray-700"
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
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-60 flex flex-col gap-4">
          <div className="bg-white dark:bg-[#0f172a] rounded-lg border border-gray-300 dark:border-gray-700 p-4">
            
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-800 dark:text-white text-base">
                ProNetwork News
              </h3>
              <InfoIcon className="text-gray-400" />
            </div>

            <div className="flex flex-col gap-3">
              {[
                "The rise of fractional leadership",
                "AI job market reaches new peak",
                "Remote work in 2026",
              ].map((title, i) => (
                <div
                  key={i}
                  className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 p-1 rounded"
                >
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                    {title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Top stories
                  </p>
                </div>
              ))}

              <button className="text-sm font-semibold text-gray-500 dark:text-gray-400 mt-1 hover:bg-gray-100 dark:hover:bg-gray-800 p-1 rounded text-left w-fit">
                Show more ▾
              </button>
            </div>

          </div>
        </div>

      </div>
    </>
  );
};

export default Network;