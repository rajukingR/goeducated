import { createSlice } from "@reduxjs/toolkit";


import { fetchSubCategoryFilteredData } from "./courseSubCategoryThunks";


const courseSubCategorySlice = createSlice({
    name: "coursebysubcategory",
    initialState: {
      data: [], 
      totalRecords: 0,
      currentPage: 1,
      totalPages: 1,
      loading: false,
      error: null,
    },
    reducers: {
    
      setCurrentPage: (state, action) => {
        state.currentPage = action.payload;
      },
      clearData: (state) => {
        state.data = []; 
        state.currentPage = 1;
      },
    },
    extraReducers: (builder) => {
      builder
        .addCase(fetchSubCategoryFilteredData.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(fetchSubCategoryFilteredData.fulfilled, (state, action) => {
  
          state.loading = false;
          state.data = action.payload?.data || [];  
          state.totalRecords = action.payload?.totalRecords || 0;  
          state.totalPages = action.payload?.totalPages || 1;
     
        })
        .addCase(fetchSubCategoryFilteredData.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload;
        });
    },
  });
  
  export const { setCurrentPage, clearData } = courseSubCategorySlice.actions;
  export default courseSubCategorySlice.reducer;
