import {  createAsyncThunk } from "@reduxjs/toolkit";
import { MyAxios, SetToken } from "../utils/token";


interface ItemL {
  email: string;
  password: string;
}

export const loginUser = createAsyncThunk(
  "login/loginUser",
  async (userData: ItemL, { rejectWithValue }) => {
    try {
      const response = await MyAxios.post("/Auth/login", userData);
      
      
      SetToken(response?.data?.data.token);
        return response.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);