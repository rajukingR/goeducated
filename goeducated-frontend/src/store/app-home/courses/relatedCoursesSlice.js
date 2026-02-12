import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  courses: [],
  isLoading: false,
  error: null,
};

const relatedCoursesSlice = createSlice({
  name: 'relatedCourses',
  initialState,
  reducers: {
    setCoursesData: (state, action) => {
      state.courses = action.payload.courses;
    },
    setCoursesLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setCoursesError: (state, action) => {
      state.error = action.payload;
    },
    clearCoursesState: (state) => {
      state.courses = [];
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
} = relatedCoursesSlice.actions;

export default relatedCoursesSlice.reducer;
