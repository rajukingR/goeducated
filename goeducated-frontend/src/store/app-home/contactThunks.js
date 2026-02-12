import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const baseURL = import.meta.env.VITE_B_END;

export const sendContactForm = createAsyncThunk(
  "contact/sendForm",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${baseURL}/communication/contact`, formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Something went wrong!");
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



export const sendNewsletterSubmission = createAsyncThunk(
  "contact/sendNewsletter",
  async (email, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${baseURL}/communication/newsletter-submission`, email);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Something went wrong!");
    }
  }
);
