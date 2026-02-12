import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const baseURL = import.meta.env.VITE_B_END;

export const fetchSubCategoryFilteredData = createAsyncThunk(
  "coursebysubcategory/fetchFilteredData",
  async ({ page, limit, subcategory, sortBy  }, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${baseURL}/course/get-courses-by-subcategory-pagination`,
        {
          params: {
            page,
            limit,
            subCategory : subcategory, 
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
