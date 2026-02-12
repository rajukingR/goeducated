import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const baseURL = import.meta.env.VITE_B_END;

  export const sendEnrollmentForm = createAsyncThunk(
  "enrollment/sendForm",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${baseURL}/enrollment/course-enrollment`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      // Extract the correct error field from server
      const serverError = error.response?.data?.error || "Something went wrong!";
      return rejectWithValue(serverError);
    }
  }
);


export const sendEnquireForm = createAsyncThunk(
  "contact/sendEnquiry",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${baseURL}/communication/course-enquiry`, formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Something went wrong!");
    }
  }
);