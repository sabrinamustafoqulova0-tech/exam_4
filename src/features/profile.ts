import { createAsyncThunk } from "@reduxjs/toolkit";
import { GetDecoded, MyAxios } from "../utils/token";

export const GetProfile = createAsyncThunk(
  "profile/getProfile",
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Profile/by-user/${id}`);
      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);

export const GetUserExperience = createAsyncThunk(
  "user/getUserExperience",
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/UserExperience/by-user/${id}`);

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
export const GetUserEducation = createAsyncThunk(
  "user/getUserEducation",
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/UserEducation/by-user/${id}`);
      console.log(response?.data);

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
export const GetUserbyId = createAsyncThunk(
  "user/GetUserbyId",
  async (id: number | null, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Profile/by-user/${id}`);
      console.log(response?.data);

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
export const GetSkill = createAsyncThunk(
  "user/GetSkill",
  async (_, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Skill`);
      console.log(response?.data);

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
export const SerchSkill = createAsyncThunk(
  "user/SerchSkill",
  async (name: any, { rejectWithValue }) => {
    try {
      const response = await MyAxios.get(`/Skill/search?name=${name}`);
      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
export const AddUserbyId = createAsyncThunk(
  "user/AddUserbyId",
  async (obj: any, { rejectWithValue, dispatch }) => {
    try {
      const response = await MyAxios.post(`/Profile`, obj);

      dispatch(GetProfile(obj.userId));
      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);

export const EditUserbyId = createAsyncThunk(
  "user/EditUserbyId",
  async (
    { id, obj }: { id: number | null; obj: any },
    { rejectWithValue, dispatch },
  ) => {
    try {
      const response = await MyAxios.put(`/Profile/${id}`, obj);

      dispatch(GetProfile(obj.userId));

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
export const AddEducation = createAsyncThunk(
  "user/AddEducation",
  async (obj: any, { rejectWithValue, dispatch }) => {
    try {
      const response = await MyAxios.post(`/UserEducation`, obj);

      dispatch(GetUserEducation(obj.userId));

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
export const EditEducation = createAsyncThunk(
  "user/EditEducation",
  async (
    { id, obj }: { id: number; obj: any },
    { rejectWithValue, dispatch },
  ) => {
    try {
      const response = await MyAxios.put(`/UserEducation/${id}`, obj);

      dispatch(GetUserEducation(obj.userId));

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
export const DeleteEducation = createAsyncThunk(
  "user/DeleteEducation",
  async (
    { id, userId }: { id: number; userId: any },
    { rejectWithValue, dispatch },
  ) => {
    try {
      const response = await MyAxios.delete(`/UserEducation/${id}`);
      dispatch(GetUserEducation(userId));

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
export const EditExperience = createAsyncThunk(
  "user/EditExperience",
  async (
    { id, obj }: { id: number; obj: any },
    { rejectWithValue, dispatch },
  ) => {
    try {
      const response = await MyAxios.put(`/UserExperience/${id}`, obj);

      dispatch(GetUserExperience(obj.userId));

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
export const AddExperience = createAsyncThunk(
  "user/AddExperience",
  async (obj: any, { rejectWithValue, dispatch }) => {
    try {
      const response = await MyAxios.post(`/UserExperience`, obj);

      dispatch(GetUserExperience(obj.userId));

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);

export const DeleteExperience = createAsyncThunk(
  "user/DeleteExperience",
  async (
    { id, userId }: { id: number; userId: any },
    { rejectWithValue, dispatch },
  ) => {
    try {
      const response = await MyAxios.delete(`/UserExperience/${id}`);
      dispatch(GetUserExperience(userId));

      return response?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Ошибка");
    }
  },
);
