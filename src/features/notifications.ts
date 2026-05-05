import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { MyAxios } from "../utils/token";



export const GetNotificationByUser = createAsyncThunk(
  "user/GetNotificationByUser",
  async (id:number, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Notification/by-user/${id}`);
        
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const GetNotificationPaned = createAsyncThunk(
  "user/GetNotificationPaned",
  async (id:number, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Notification/paged?userId=${id}`);
        
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const DeleteNotification = createAsyncThunk(
  "user/DeleteNotification",
  async (id:number, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await MyAxios.delete(`/Notification/${id}`);
      
      const state: any = getState();
      const userId = state.slice.dataUMe?.id;
      if (userId) {
        dispatch(GetNotificationPaned(userId));
        dispatch(GetNotificationByUser(userId));
      }
      
      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const PatchNotification = createAsyncThunk(
  "user/PatchNotification",
  async (id:number, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await MyAxios.patch(`/Notification/${id}/read`);
      
      const state: any = getState();
      const userId = state.slice.dataUMe?.id;
      if (userId) {
        dispatch(GetNotificationPaned(userId));
        dispatch(GetNotificationByUser(userId));
      }
      
      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);