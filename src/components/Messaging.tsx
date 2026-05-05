import React, { useEffect, useState } from "react";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import EditIcon from "@mui/icons-material/Edit";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import SendIcon from "@mui/icons-material/Send";
import { useDispatch, useSelector } from "react-redux";
import {
  DeleteConversation,
  GetConversations,
  GetMessage,
  PostMessage,
} from "../features/messaging";
import { GetDecoded } from "../utils/token";
import type { AppDispatch } from "../store/store";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDarkMode } from "./Layout";

const Messaging = () => {
  const [search, setSearch] = useState("");
  const { darkMode } = useDarkMode();
  const dispatch = useDispatch<AppDispatch>();
  const decoded = GetDecoded();
  const dataMessages = useSelector((state: any) => state.slice.dataMessages);
  const dataConversations = useSelector((state: any) => state.slice.dataConversations);

  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [content, setContent] = useState("");

  const filteredConversations = dataConversations?.filter((conv: any) =>
    conv?.user1?.fullName?.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    dispatch(GetConversations());
  }, [dispatch]);

  const handleSelectConversation = (conv: any) => {
    setSelectedConversation(conv);
    dispatch(GetMessage(conv.id));
  };

  const handleSend = () => {
    if (!content.trim() || !selectedConversation) return;
    dispatch(PostMessage({ conversationId: selectedConversation.id, content: content.trim() }));
    setContent("");
  };

  return (
    <div className="w-full pt-[30px] min-h-screen bg-gray-100 dark:bg-[#060a13] flex justify-center p-6 transition-colors duration-300">
      <div className="w-[1100px] flex gap-4">

        {/* LEFT — conversations list */}
        <div className="w-[260px] bg-white dark:bg-[#0f172a] rounded-xl border border-[#e0e0e0] dark:border-gray-700 shadow-sm p-3 flex flex-col">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-gray-900 dark:text-white">Messaging</h2>
            <div className="flex gap-2 text-gray-500 dark:text-gray-400">
              <MoreHorizIcon fontSize="small" />
              <EditIcon fontSize="small" />
            </div>
          </div>

          <input
            placeholder="Search messages"
            className="border border-[#e0e0e0] dark:border-gray-600 dark:bg-[#1e293b] dark:text-white dark:placeholder-gray-400 rounded px-2 py-1 text-sm mb-3 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="flex flex-col gap-3">
            {filteredConversations?.map((conv: any) => (
              <div
                key={conv.id}
                onClick={() => handleSelectConversation(conv)}
                className={`flex gap-2 items-center cursor-pointer p-2 rounded-lg transition ${
                  selectedConversation?.id === conv.id
                    ? "bg-blue-50 dark:bg-blue-900/30"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center font-bold text-sm text-gray-700 dark:text-white">
                  {conv?.user1?.fullName?.charAt(0) || "U"}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {conv.user1?.fullName || "User"}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate w-[120px]">
                    {conv.lastMessage || "No messages yet"}
                  </p>
                </div>
                <button
                  className="cursor-pointer text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400"
                  onClick={(ev) => { ev.stopPropagation(); dispatch(DeleteConversation(conv.id)); }}
                >
                  <DeleteIcon sx={{ width: "18px" }} />
                </button>
              </div>
            ))}

            {filteredConversations?.length === 0 && (
              <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-4">
                No conversations yet
              </p>
            )}
          </div>
        </div>

        {/* CENTER — chat */}
        <div className="flex-1 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e0e0e0] dark:border-gray-700 shadow-sm flex flex-col">
          {selectedConversation ? (
            <>
              {/* Header */}
              <div className="p-4 border-b border-[#e0e0e0] dark:border-gray-700 flex justify-between items-center">
                <div className="flex gap-2 items-center">
                  <div className="px-[20px] py-[8px] rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center font-bold text-gray-700 dark:text-white">
                    {selectedConversation.user1?.fullName}
                  </div>
                </div>
                <div className="flex gap-3 text-gray-500 dark:text-gray-400">
                  <StarBorderIcon />
                  <MoreHorizIcon />
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 p-4 flex flex-col gap-3 overflow-y-auto max-h-[500px]">
                {dataMessages?.map((msg: any) => {
                  const isMe = msg.senderId === decoded?.sub;
                  return (
                    <div key={msg.id} className={`flex ${isMe ? "justify-end" : "gap-2"}`}>
                      {!isMe && (
                        <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-xs font-bold text-gray-700 dark:text-white">
                          {msg.senderName?.charAt(0) || "U"}
                        </div>
                      )}
                      <div className={`p-2 rounded-xl text-sm max-w-[250px] ${isMe ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-700 dark:text-white"}`}>
                        {msg.content}
                      </div>
                    </div>
                  );
                })}
                {dataMessages?.length === 0 && (
                  <p className="text-center text-gray-400 dark:text-gray-500 text-sm mt-10">
                    No messages yet. Say hi!
                  </p>
                )}
              </div>

              {/* Input */}
              <div className="border-t border-[#e0e0e0] dark:border-gray-700 p-3 flex items-center gap-2">
                <input
                  className="flex-1 border border-[#e0e0e0] dark:border-gray-600 dark:bg-[#1e293b] dark:text-white dark:placeholder-gray-400 rounded-full px-3 py-2 text-sm outline-none"
                  placeholder="Write a message..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button
                  onClick={handleSend}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full flex items-center gap-1 transition"
                >
                  Send <SendIcon fontSize="small" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400 dark:text-gray-500">
              Select a conversation to start messaging
            </div>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div className="w-[260px] bg-white dark:bg-[#0f172a] rounded-xl border border-[#e0e0e0] dark:border-gray-700 shadow-sm p-4 flex flex-col gap-4">
          <div>
            <h3 className="font-semibold text-sm mb-2 text-gray-900 dark:text-white">
              Conversation Options
            </h3>
            <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
              <p className="cursor-pointer hover:text-red-500 dark:hover:text-red-400">Mute Conversation</p>
              <p className="cursor-pointer hover:text-red-500 dark:hover:text-red-400">Archive Chat</p>
              <p className="cursor-pointer hover:text-red-500 dark:hover:text-red-400">Delete Chat</p>
              <p className="cursor-pointer hover:text-red-500 dark:hover:text-red-400">Block User</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Messaging;