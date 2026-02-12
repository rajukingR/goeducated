import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  courses: [],
  showViewAll: false,
  isLoading: false,
  error: null,
};

const homeCoursesTabSlice = createSlice({
  name: 'homeCoursesTab',
  initialState,
  reducers: {
    setCoursesData: (state, action) => {
      state.courses = action.payload.courses;
      state.showViewAll = action.payload.showViewAll;
    },
    setCoursesLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setCoursesError: (state, action) => {
      state.error = action.payload;
    },
    clearCoursesState: (state) => {
      state.courses = [];
      state.showViewAll = false;
      state.isLoading = false;
      state.error = null;
    },
  },
});

export const {
  setCoursesData,
  setCoursesLoading,
  setCoursesError,
  clearCoursesState,
} = homeCoursesTabSlice.actions;

export default homeCoursesTabSlice.reducer;
