import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { MyAxios, SetToken } from "../utils/token";

interface Item {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: string;
}

export const registerUser = createAsyncThunk(
  "register/registerUser",
  async (userData: Item, { rejectWithValue }) => {
    try {
      const response = await MyAxios.post("/Auth/register", userData);
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
