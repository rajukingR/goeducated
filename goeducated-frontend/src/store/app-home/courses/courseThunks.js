import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const baseURL = import.meta.env.VITE_B_END;

export const fetchFilteredData = createAsyncThunk(
  "allcourses/fetchFilteredData",
  async ({ page, limit, sortBy }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${baseURL}/course/get-all-courses-pagination?page=${page}&limit=${limit}&sortBy=${sortBy}`
      );
    
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
