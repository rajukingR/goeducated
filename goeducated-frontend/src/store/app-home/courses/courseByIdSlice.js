import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  course: null,
  loading: false,
  error: null,
};

const courseByIdSlice = createSlice({
  name: 'coursebyid',
  initialState,
  reducers: {
    setCourseLoading(state, action) {
      state.loading = action.payload;
    },
    setCourseError(state, action) {
      state.error = action.payload;
    },
    setCourseData(state, action) {
      state.course = action.payload;
      state.error = null;
    },
    clearCourse(state) {
      state.course = null;
      state.error = null;
    },
  },
});

export const {
  setCourseLoading,
  setCourseError,
  setCourseData,
  clearCourse,
} = courseByIdSlice.actions;

export default courseByIdSlice.reducer;
