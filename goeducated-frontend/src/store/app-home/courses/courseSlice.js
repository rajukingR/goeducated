import { createSlice } from "@reduxjs/toolkit";
import { fetchFilteredData } from "./courseThunks";

const courseSlice = createSlice({
  name: "allcourses",
  initialState: {
    data: [],
    currentPage: 1,
    totalRecords: 0,
    totalPages: 1,
    loading: false,
    error: null,
  },
  reducers: {
    setCurrentPage: (state, action) => {
      if (state.currentPage !== action.payload) {
        state.currentPage = action.payload;
      }
    },
    clearData: (state) => {
      state.data = [];
      state.currentPage = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFilteredData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFilteredData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload?.data || [];
        state.totalRecords = action.payload?.totalRecords || 0;
        state.totalPages = action.payload?.totalPages || 1;

      })
      .addCase(fetchFilteredData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCurrentPage, clearData } = courseSlice.actions;
export default courseSlice.reducer;