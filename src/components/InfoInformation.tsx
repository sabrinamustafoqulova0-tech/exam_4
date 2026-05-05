import React, { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../store/store";
import {
  AddComment,
  GetComment,
  InfoInformationHome,
  LikeHome,
  RepostHome,
} from "../features/home";
import AddIcon from "@mui/icons-material/Add";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import InsertCommentIcon from "@mui/icons-material/InsertComment";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import { GetDecoded } from "../utils/token";
import { useFormik } from "formik";
import { useDarkMode } from "./Layout";

const decoded: any = GetDecoded();

const InfoInformation = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { darkMode } = useDarkMode();
  const { id } = useParams();
  const dataIinfor = useSelector((state: any) => state.slice.dataIinfor);
  const dataLikes = useSelector((state: any) => state.slice.dataLi);
  const dataComment = useSelector((state: any) => state.slice.dataComment);

  const formik = useFormik({
    initialValues: { content: "" },
    onSubmit: (values) => {
      dispatch(AddComment({ id: Number(id), content: values.content }));
      formik.resetForm();
    },
  });

  const inputRef: any = useRef(null);
  const dataP = useSelector((state: any) => state.slice.dataP);

  const handleClick = () => inputRef.current.focus();

  useEffect(() => {
    if (id) {
      dispatch(InfoInformationHome(Number(id)));
      dispatch(GetComment(Number(id)));
    }
  }, [id, dispatch]);

  const navigate = useNavigate();

  return (
    <div className="bg-[#E9EDED] dark:bg-[#060a13] pt-[30px] min-h-screen font-sans py-6 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex items-start gap-6 px-4">
        <div className="w-[400px]"></div>

        {/* LEFT SIDEBAR */}
        <div
          onClick={() => navigate(`/layout/profile/${dataP?.user?.id}`)}
          className="w-[225px] fixed flex flex-col gap-[10px]"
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
                {decoded.fullName}
              </h2>
              <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-1 leading-4">
                Email: {decoded.email}
              </p>
              <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-1 leading-4">
                Role: {decoded.role}
              </p>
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
        </div>

        {/* CENTER — POST */}
        <div className="p-[20px] w-[650px] ml-[-150px] border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#0f172a]">
          <div className="flex justify-between">
            <div className="flex gap-2 my-[10px]">
              <div className="w-12 h-12 rounded-[50%]"></div>
              <div>
                <h3 className="font-semibold text-sm text-gray-900 dark:text-white hover:text-blue-600 hover:underline cursor-pointer">
                  {dataIinfor?.authorName}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Global Head of Strategy • 2nd</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">2h • 🌐</p>
              </div>
            </div>
          </div>

          <p className="text-gray-800 dark:text-gray-200">{dataIinfor?.content}</p>
          <img src={import.meta.env.VITE_API_IMAGES + dataIinfor?.imageUrl} alt="" />

          <div className="flex justify-between px-2 py-1 border-t border-gray-100 dark:border-gray-700 mt-[30px]">
            <button
              onClick={() => dispatch(LikeHome(dataIinfor?.id))}
              className={`${dataIinfor?.likedByMe ? "text-red-500" : "text-gray-600 dark:text-gray-400"} flex-1 py-3 flex justify-center items-center gap-1 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded`}
            >
              <ThumbUpOffAltIcon /><p>Like</p>
            </button>
            <button
              onClick={handleClick}
              className="flex-1 py-3 flex justify-center items-center gap-1 text-gray-600 dark:text-gray-400 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <InsertCommentIcon /><p>Comment</p>
            </button>
            <button
              onClick={() => dispatch(RepostHome(dataIinfor?.id))}
              className="flex-1 py-3 flex justify-center items-center gap-1 text-gray-600 dark:text-gray-400 font-semibold text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <AddIcon /><p>Repost</p>
            </button>
          </div>

          {/* COMMENT FORM */}
          <form className="flex items-center justify-around mt-4" onSubmit={formik.handleSubmit}>
            <img className="border rounded-[50%] w-[40px] h-[40px]" src="" alt="" />
            <input
              ref={inputRef}
              type="text"
              className="border px-[10px] py-[5px] border-gray-500 dark:border-gray-600 dark:bg-[#1e293b] dark:text-white rounded-2xl w-[60%] outline-none"
              name="content"
              value={formik.values.content}
              onChange={formik.handleChange}
            />
            <button className="bg-[#7793E4] text-white px-[15px] py-[5px] rounded-2xl" type="submit">
              Send
            </button>
          </form>

          {/* COMMENTS */}
          <div>
            {dataComment?.map((el: any) => (
              <div key={el.id}>
                <div className="flex justify-between">
                  <div className="flex gap-2 my-[10px]">
                    <div className="w-12 h-12 rounded-[50%]">
                      <img className="w-12 h-12 rounded-[50%]" src={el?.authorImageUrl} alt="" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-gray-900 dark:text-white hover:text-blue-600 hover:underline cursor-pointer">
                        {el?.authorName}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">2h • 🌐</p>
                    </div>
                  </div>
                </div>
                <p className="text-gray-800 dark:text-gray-200">{el.content}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="w-[250px]"></div>

        {/* RIGHT PANEL */}
        <div className="flex fixed right-[200px] flex-col">
          <div className="bg-[#0a2e57] w-[250px] rounded-2xl p-6 text-white flex flex-col gap-4">
            <div className="flex items-center gap-1 font-bold text-lg">
              <span>Linked</span>
              <span className="bg-white text-[#0a66c2] px-1 rounded text-sm font-bold">in</span>
            </div>
            <div className="text-2xl font-semibold leading-snug">
              <span>Your job search </span>
              <span className="text-[#70b5f9]">powered by your network</span>
            </div>
            <button className="bg-[#0a66c2] w-fit px-4 py-1 rounded-full text-sm font-semibold">Explore jobs</button>
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt=""
              className="w-full h-[180px] object-cover rounded-xl"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default InfoInformation;