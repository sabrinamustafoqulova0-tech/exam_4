import {  createAsyncThunk } from "@reduxjs/toolkit";
import { MyAxios } from "../utils/token";




export const GetOrganisations = createAsyncThunk(
  "organisations/getOrganisations",
  async (_, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get("/Organization");
      console.log(response?.data);
      
      return response?.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  }
);