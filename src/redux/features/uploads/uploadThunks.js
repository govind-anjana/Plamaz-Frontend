import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const uploadData = createAsyncThunk(
  "upload/uploadData",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post("http://localhost:5000/merge", formData, {
        responseType: "blob",
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);
