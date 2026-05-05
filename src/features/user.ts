import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { MyAxios } from "../utils/token";




export const GetUserMe = createAsyncThunk(
  "user/getUserMe",
  async (_, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get("/User/me");
      
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const GetUserDirectory = createAsyncThunk(
  "user/getUserDirectory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get("/User/directory");
      
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const GetUserConnection = createAsyncThunk(
  "user/GetUserConnection",
  async (_, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get("/Connection/pending");
      
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const AddUserConnection = createAsyncThunk(
  "user/AddUserConnection",
  async (id:any, { rejectWithValue }) => {
    try {
      const response = await MyAxios.post(`/Connection/send/${id}`);
      
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const EditserConnection = createAsyncThunk(
  "user/EditserConnection",
  async (id:any, { rejectWithValue,dispatch }) => {
    try {
      const response = await MyAxios.put(`/Connection/${id}/respond`);
      
      dispatch(GetUserConnection())      
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
export const DeleteserConnection = createAsyncThunk(
  "user/DeleteserConnection",
  async (id:any, { rejectWithValue,dispatch }) => {
    try {
      const response = await MyAxios.delete(`/Connection/${id}`);

      dispatch(GetUserConnection())
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);
