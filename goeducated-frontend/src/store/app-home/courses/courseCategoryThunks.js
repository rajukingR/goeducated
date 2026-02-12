import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const baseURL = import.meta.env.VITE_B_END;

export const fetchCategoryFilteredData = createAsyncThunk(
  "coursebycategory/fetchFilteredData",
  async ({ page, limit, category, sortBy  }, { rejectWithValue }) => {

    console.log(category,"jjjjjjjjjjjjjjjffffffffffff");
    
    switch (category) {
      case "Certification":
        category = "Certification"; 
        break;
      case "ai-certification":
        category = "Professional Certification";
        break;
      case "foundation":
        category = "Foundation";
        break;
      case "competitive":
        category = "Competitive";
        break;
      case "diploma":
        category = "Diploma Course";
        break;
      case "under-graduation-diploma":
        category = "U G Diploma";
        break;
      case "post-graduation-diploma":
        category = "Post Graduate Diploma Course";
        break;
      case "graduate":
        category = "Bachelor Degree";
        break;
      case "post-graduate":
        category = "Master Degree";
        break;
      case "master of arts":
        category = "master-of-arts";
        break;
      case "study abroad":
        category = "Study Abroad";
        break;
      case "counselling":
        category = "Counselling";
        break;
      default:
        break;
    }
    try {
      const response = await axios.get(
        `${baseURL}/course/get-courses-by-category-pagination`,
        {
          params: {
            page,
            limit,
            courseCategory: category, 
            sortBy,
          },
        }

      );
    
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
