import React, { useEffect, useState } from "react";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import InsertCommentIcon from "@mui/icons-material/InsertComment";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import GroupsIcon from "@mui/icons-material/Groups";
import LocalPostOfficeIcon from "@mui/icons-material/LocalPostOffice";
import DateRangeIcon from "@mui/icons-material/DateRange";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import type { AppDispatch } from "../store/store";
import {
  AddHome,
  EditHome,
  GetFeedHome,
  GetHome,
  LikeHome,
  RepostHome,
  Upload,
} from "../features/home";
import type { ItemDe, ItemF, ItemH } from "../features/counterSlice";
import { GetDecoded } from "../utils/token";
import { GetProfile } from "../features/profile";
import { useFormik } from "formik";
import { GetOrganisations } from "../features/organisation";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import { AddUserConnection, GetUserDirectory, GetUserMe } from "../features/user";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useDarkMode } from "./Layout";

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { darkMode } = useDarkMode();
  const data = useSelector((state: any) => state.slice.dataH);
  const dataF = useSelector((state: any) => state.slice.dataF);
  const fileUrl = useSelector((state: any) => state.slice.fileUrl);
  const dataLikes = useSelector((state: any) => state.slice.dataLi);
  const dataUMe = useSelector((state: any) => state.slice.dataUMe);
  const dataP = useSelector((state: any) => state.slice.dataP);
  const dataDe = useSelector((state: any) => state.slice.dataDe);

  const formik = useFormik({
    initialValues: {
      content: "",
      imageUrl: null,
      organizationId: null,
    },
    onSubmit: (values) => {
      const obj = {
        content: values.content,
        imageUrl: fileUrl,
        organizationId: values.organizationId,
      };
      dispatch(AddHome(obj));
      formik.resetForm();
    },
  });

  const navigate = useNavigate();
  const [editId, setEditId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState("");
  const [open, setOpen] = useState(false);
  const decoded: any = GetDecoded();

  useEffect(() => {
    dispatch(GetOrganisations());
    dispatch(GetUserMe());
    dispatch(GetHome());
    dispatch(GetFeedHome());
    dispatch(GetUserDirectory());
    dispatch(GetProfile(decoded?.sub));
  }, [dispatch]);

  return (
    <>
      <div className="bg-[#E9EDED] dark:bg-[#060a13] pt-[20px] min-h-screen font-sans py-6 transition-colors duration-300">
        <div className="max-w-6xl mx-auto flex items-start gap-6 px-4">
          <div className="w-[225px]"></div>

          {/* LEFT SIDEBAR */}
          <div
            onClick={() => navigate(`/layout/profile/${dataP?.user?.id}`)}
            className="w-[225px] fixed flex flex-col gap-[8px]"
          >
            <div className="bg-white dark:bg-[#0f172a] rounded-t-lg border border-gray-300 dark:border-gray-700 overflow-hidden">
              <div className="h-[80px] bg-[#7793E4] pl-[180px] text-[#7793E4] py-[16px]">
                <ModeEditIcon sx={{ backgroundColor: "white", borderRadius: "50%" }} />
              </div>
              <div className="flex flex-col items-start px-3 pb-3 -mt-[32px]">
                <div className="w-[72px] h-[72px] bg-white rounded-full border-2 border-white overflow-hidden shadow-sm">
                  <img src="" alt="" className="w-full h-full object-cover bg-gray-200" />
                </div>
                <h2 className="mt-4 font-semibold text-[16px] text-gray-900 dark:text-white hover:underline cursor-pointer">
                  {dataUMe?.fullName}
                </h2>
                <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-1 leading-4">Email: {dataUMe?.email}</p>
                <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-1 leading-4">Role: {dataUMe?.role}</p>
                <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-1 leading-4">Phone: {dataUMe?.phoneNumber}</p>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
                <div className="px-3">
                  <span className="text-[12px] text-gray-500 dark:text-gray-400 font-semibold">View all analytics</span>
                </div>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
                <div className="px-3 flex justify-between items-center">
                  <div>
                    <p className="text-[12px] font-semibold text-gray-900 dark:text-white">My Network / Connections</p>
                    <p className="text-[12px] font-semibold text-gray-500 dark:text-gray-400">Grow your network</p>
                  </div>
                  <span className="text-gray-600 text-lg">👤+</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0f172a] border border-gray-300 dark:border-gray-700 p-3 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
              <p className="text-[12px] text-gray-500 dark:text-gray-400">Achieve your professional goals</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-3 h-3 bg-[#e7a33e] rounded-sm"></div>
                <span className="text-[12px] font-semibold text-gray-900 dark:text-white underline">Try Premium for free</span>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0f172a] rounded-b-lg border border-gray-300 dark:border-gray-700 py-2">
              {[
                { icon: <BookmarkIcon />, label: "Saved Items" },
                { icon: <GroupsIcon />, label: "Groups" },
                { icon: <LocalPostOfficeIcon />, label: "Newsletters" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 px-3 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
                  <span className="text-gray-600 dark:text-gray-400">{item.icon}</span>
                  <span className="text-[12px] font-semibold text-gray-600 dark:text-gray-300">{item.label}</span>
                </div>
              ))}
              <div className="flex items-center justify-between px-3 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
                <div className="flex items-center gap-3">
                  <DateRangeIcon className="text-gray-600 dark:text-gray-400" />
                  <span className="text-[12px] font-semibold text-gray-600 dark:text-gray-300">Events</span>
                </div>
                <span className="text-gray-400 text-xl font-light">+</span>
              </div>
            </div>
          </div>

          {/* CENTER */}
          <div className="flex-1 flex flex-col gap-3">
            <div className="flex-1 max-w-[555px]">
              <div className="bg-white dark:bg-[#0f172a] rounded-lg border border-[#e0e0e0] dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="p-4">
                  <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Prepare for your job search</h2>
                  <div className="w-full h-[250px] bg-[#001529] rounded-sm flex items-center justify-center overflow-hidden mb-4">
                    <img src="" alt="Dashboard Preview" className="w-full h-full object-cover opacity-80" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                    Add details about your work experience and skills to showcase your strengths to recruiters.
                  </p>
                  <button className="bg-[#0a66c2] hover:bg-[#004182] text-white font-semibold py-1.5 px-4 rounded-full transition duration-200">
                    Update profile
                  </button>
                </div>
              </div>
            </div>

            {/* FORM */}
            <form
              onSubmit={formik.handleSubmit}
              className="bg-white dark:bg-[#0f172a] rounded-lg border border-gray-300 dark:border-gray-700 p-4"
            >
              <div className="flex gap-2">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0">
                  <img src="" alt="" className="rounded-full" />
                </div>
                <input
                  className="flex-1 text-left px-4 border border-gray-300 dark:border-gray-600 dark:bg-[#1e293b] dark:text-white rounded-full text-gray-500 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                  type="text"
                  name="content"
                  value={formik.values.content}
                  onChange={formik.handleChange}
                  placeholder="Start a text"
                />
              </div>
              <div className="flex justify-around mt-3">
                <input
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    let formData = new FormData();
                    formData.append("file", file);
                    dispatch(Upload(formData));
                  }}
                  type="file"
                  className="hidden"
                  id="media-input"
                />
                <label htmlFor="media-input" className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer text-gray-500 dark:text-gray-400 text-sm font-semibold">
                  <span className="text-blue-400">🖼️</span> Media
                </label>
                <div className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer text-gray-500 dark:text-gray-400 text-sm font-semibold">
                  <span className="text-red-400">📝</span> Write article
                </div>
                <button type="submit" className="text-gray-600 dark:text-gray-300 font-semibold text-sm hover:text-blue-600">Save</button>
              </div>
            </form>

            {/* POSTS */}
            <div>
              <div>
                {data?.map((e: ItemH) => {
                  const isMyPost = e.userId === dataUMe?.id;
                  const isEditing = editId === e.id;
                  return (
                    <div
                      key={e.id}
                      onClick={() => !isEditing && navigate(`/layout/home/${e.id}`)}
                      className="p-[20px] border border-gray-300 dark:border-gray-700 rounded-lg my-11 bg-white dark:bg-[#0f172a] cursor-pointer"
                    >
                      <div className="flex justify-between">
                        <div className="flex gap-2 my-[10px]">
                          <div className="w-12 h-12 rounded-[50%]">
                            <img className="w-12 h-12 rounded-[50%]" src={import.meta.env.VITE_API_IMAGES + e.authorImageUrl} alt="" />
                          </div>
                          <div>
                            <h3
                              onClick={(event) => { event.stopPropagation(); navigate(`/layout/user/${e.userId}`); }}
                              className="font-semibold text-sm text-gray-900 dark:text-white hover:text-blue-600 hover:underline cursor-pointer"
                            >
                              {e.authorName}
                            </h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">2h • 🌐</p>
                          </div>
                        </div>
                        {isMyPost && (
                          <button
                            onClick={(event) => { event.stopPropagation(); setEditId(e.id); setEditContent(e.content); }}
                            className="text-gray-400 w-[20px] hover:text-blue-600"
                          >
                            <ModeEditIcon fontSize="small" />
                          </button>
                        )}
                      </div>

                      {isEditing ? (
                        <div onClick={(e) => e.stopPropagation()} className="flex flex-col gap-2 mt-2">
                          <textarea
                            className="w-full border border-gray-300 dark:border-gray-600 dark:bg-[#1e293b] dark:text-white rounded-lg p-2 text-sm resize-none"
                            rows={3}
                            value={editContent}
                            onChange={(ev) => setEditContent(ev.target.value)}
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={(ev) => { ev.stopPropagation(); dispatch(EditHome({ id: e.id, edited: { content: editContent } })); setEditId(null); }}
                              className="px-4 py-1 bg-[#0a66c2] text-white rounded-full text-sm font-semibold hover:bg-[#004182]"
                            >Save</button>
                            <button
                              onClick={(ev) => { ev.stopPropagation(); setEditId(null); }}
                              className="px-4 py-1 border border-gray-500 text-gray-600 dark:text-gray-300 rounded-full text-sm font-semibold hover:bg-gray-100 dark:hover:bg-gray-700"
                            >Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <p className="text-gray-800 dark:text-gray-200">{e.content}</p>
                          <img src={import.meta.env.VITE_API_IMAGES + e.imageUrl} alt="" />
                        </>
                      )}

                      <div className="flex justify-between px-2 py-1 border-t border-gray-100 dark:border-gray-700 mt-[30px]">
                        <button
                          onClick={(event) => { event.stopPropagation(); dispatch(LikeHome(e.id)); }}
                          className={`${e?.likedByMe ? "text-red-500" : "text-gray-600 dark:text-gray-400"} flex-1 py-3 flex justify-center items-center gap-1 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded`}
                        >
                          <ThumbUpOffAltIcon /><p>Like</p>
                        </button>
                        <button
                          onClick={(event) => { event.stopPropagation(); navigate(`/layout/home/${e.id}`); }}
                          className="flex-1 py-3 flex justify-center items-center gap-1 text-gray-600 dark:text-gray-400 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                        >
                          <InsertCommentIcon /><p>Comment</p>
                        </button>
                        <button
                          onClick={(event) => { event.stopPropagation(); dispatch(RepostHome(e.id)); }}
                          className="flex-1 py-3 flex justify-center items-center gap-1 text-gray-600 dark:text-gray-400 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                        >
                          <AddIcon /><p>Repost</p>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                {dataF?.map((e: ItemF) => (
                  <div
                    key={e.id}
                    onClick={() => navigate(`/layout/home/${e.id}`)}
                    className="p-[20px] border border-gray-300 dark:border-gray-700 rounded-lg my-11 bg-white dark:bg-[#0f172a] cursor-pointer"
                  >
                    <div className="flex justify-between">
                      <div className="flex gap-2 my-[10px]">
                        <div className="w-12 h-12 rounded-[20px]">
                          <img className="w-12 h-12 rounded-[20px]" src={import.meta.env.VITE_API_IMAGES + e.authorImageUrl} alt="" />
                        </div>
                        <div>
                          <h3
                            onClick={(event) => { event.stopPropagation(); navigate(`/layout/user/${e.userId}`); }}
                            className="font-semibold text-sm text-gray-900 dark:text-white hover:text-blue-600 hover:underline cursor-pointer"
                          >
                            {e.authorName}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">2h • 🌐</p>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-800 dark:text-gray-200">{e.content}</p>
                    <img src={import.meta.env.VITE_API_IMAGES + e.imageUrl} alt="" />

                    <div className="flex justify-between px-2 py-1 border-t border-gray-100 dark:border-gray-700 mt-[30px]">
                      <button
                        onClick={(event) => { event.stopPropagation(); dispatch(LikeHome(e.id)); }}
                        className={`${e?.likedByMe ? "text-red-500" : "text-gray-600 dark:text-gray-400"} flex-1 py-3 flex justify-center items-center gap-1 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded`}
                      >
                        <ThumbUpOffAltIcon /><p>Like</p>
                      </button>
                      <button
                        onClick={(event) => { event.stopPropagation(); navigate(`/layout/home/${e.id}`); }}
                        className="flex-1 py-3 flex justify-center items-center gap-1 text-gray-600 dark:text-gray-400 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                      >
                        <InsertCommentIcon /><p>Comment</p>
                      </button>
                      <button
                        onClick={(event) => { event.stopPropagation(); dispatch(RepostHome(e.id)); }}
                        className="flex-1 py-3 flex justify-center items-center gap-1 text-gray-600 dark:text-gray-400 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                      >
                        <AddIcon /><p>Repost</p>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="w-[300px] hidden lg:flex flex-col gap-2">
            <section className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f172a] p-4 shadow-sm">
              <div>
                <h2 className="mb-4 font-bold text-gray-700 dark:text-white">Users</h2>
                {dataDe?.slice(0, 3).map((u: ItemDe) => (
                  <div key={u.id}>
                    <div
                      onClick={() => navigate(`/layout/user/${u.id}`)}
                      className="flex gap-3 mb-4 border-b border-gray-200 dark:border-gray-700 pb-4 cursor-pointer"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-bold text-gray-900 dark:text-white">{u.fullName}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Email: {u.userName}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Role: {u.role}</span>
                        <button
                          onClick={(event) => { dispatch(AddUserConnection(u.id)); event.stopPropagation(); setOpen(true); }}
                          className="mt-4 cursor-pointer px-4 py-1.5 rounded-full bg-white dark:bg-[#1e293b] dark:text-white border border-gray-300 dark:border-gray-600 flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          <PersonAddIcon fontSize="small" />
                          Connect
                        </button>
                        <Snackbar open={open} autoHideDuration={3000} onClose={() => setOpen(false)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                          <Alert onClose={() => setOpen(false)} severity="success" variant="filled" sx={{ width: "100%", backgroundColor: "blue" }}>
                            Pending
                          </Alert>
                        </Snackbar>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button onClick={() => navigate("/layout/network")} variant="contained" sx={{ borderRadius: "40px", marginLeft: "60px" }}>
                Show more ▾
              </Button>
            </section>
          </div>

        </div>
      </div>
    </>
  );
};

export default Home;