import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { MyAxios } from "../utils/token";




export const GetMessage = createAsyncThunk(
  "user/GetMessage",
  async (id:number, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Message/by-conversation/${id}`);
        
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const PostMessage = createAsyncThunk(
  "message/PostMessage",
  async (obj: { conversationId: number; content: string }, { rejectWithValue, dispatch }) => {
    try {
      const response = await MyAxios.post(`/Message`, obj);
      dispatch(GetMessage(obj.conversationId)); // обновляем сообщения после отправки
      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const DeleteConversation = createAsyncThunk(
  "message/DeleteConversation",
  async (id: number, { rejectWithValue, dispatch }) => {
    try {
      const response = await MyAxios.delete(`/Conversation/${id}`);
      dispatch(GetConversations()); // обновляем список после удаления
      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const GetConversations = createAsyncThunk(
  "message/GetConversations",
  async (_, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Conversation`);
      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const CreateConversation = createAsyncThunk(
  "message/CreateConversation",
  async (otherUserId: number, { rejectWithValue }) => {
    try {
      const response = await MyAxios.post(`/Conversation`, { otherUserId });
      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);


