import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { MyAxios } from "../utils/token";

export const GetUserJob = createAsyncThunk(
  "user/GetUserJob",
  async (_, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get("/Job");
      console.log(response?.data);
      
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const InfoJobById = createAsyncThunk(
  "home/InfoJob",
  async (id:any, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Job/${id}`);
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const GetUserJobSearch = createAsyncThunk(
  "job/GetUserJob",
  async ({ title, location }: any, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(
        `/Job/search?title=${title}&location=${location}`
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);