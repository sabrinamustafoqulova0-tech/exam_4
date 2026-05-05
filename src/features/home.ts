import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { MyAxios } from "../utils/token";




export const GetHome = createAsyncThunk(
  "home/homeUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get("/Post");
      
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const GetFeedHome = createAsyncThunk(
  "home/feedUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get("/Post/feed");
      
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);

export const AddHome = createAsyncThunk(
  "home/AddHome",
  async (obj:any, { rejectWithValue,  dispatch }) => {
    try {
      const response = await MyAxios.post("/Post", obj);
          dispatch(GetHome());
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const Upload = createAsyncThunk(
  "home/Upload",
  async (obj:any, { rejectWithValue,dispatch }) => {
    try {
      const response = await MyAxios.post("/Upload/photo", obj);
      dispatch(GetHome())
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);


export const LikeHome = createAsyncThunk(
  "home/LikeHome",
  async (id:number, { rejectWithValue,  dispatch }) => {
    try {
      const response = await MyAxios.post(`/Post/${id}/like`);
          dispatch(GetHome());
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const RepostHome = createAsyncThunk(
  "home/RepostHome",
  async (id:number, { rejectWithValue,  dispatch }) => {
    try {
      const response = await MyAxios.post(`/Post/${id}/repost`);
      console.log(response?.data);
          dispatch(GetHome());
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const AddComment = createAsyncThunk(
  "home/AddComment",
  async ({id, content}:{id:number,content:any}, { rejectWithValue,  dispatch }) => {
    try {
      const response = await MyAxios.post(`/Post/${id}/comments`, {content});
          dispatch(GetHome());
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const InfoInformationHome = createAsyncThunk(
  "home/InfoInformation",
  async (id:number, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Post/${id}`);
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const GetComment = createAsyncThunk(
  "home/GetComment",
  async (id:number, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Post/${id}/comments`);
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const EditHome = createAsyncThunk(
  "home/EditHome",
  async ({id, edited}:{id:number,edited:any}, { rejectWithValue,  dispatch }) => {
    try {
      const response = await MyAxios.put(`/Post/${id}`, edited);
          dispatch(GetHome());
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);