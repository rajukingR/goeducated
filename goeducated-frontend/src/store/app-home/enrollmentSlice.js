// enrollmentSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { sendEnrollmentForm } from "./enrollmentThunks";

const enrollmentSlice = createSlice({
  name: "enrollment",
  initialState: {
    enrollment: {
      loading: false,
      success: false,
      error: null,
    },
  },
  reducers: {
    clearEnrollmentState: (state) => {
      state.enrollment.loading = false;
      state.enrollment.success = false;
      state.enrollment.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendEnrollmentForm.pending, (state) => {
        state.enrollment.loading = true;
        state.enrollment.success = false;
        state.enrollment.error = null;
      })
      .addCase(sendEnrollmentForm.fulfilled, (state, action) => {
        state.enrollment.loading = false;
        state.enrollment.success = true;
        state.enrollment.error = null;
      })
      .addCase(sendEnrollmentForm.rejected, (state, action) => {
  state.enrollment.loading = false;
  state.enrollment.success = false;
  state.enrollment.error = action.payload; // now correctly stores server error
});

  },
});

export const { clearEnrollmentState } = enrollmentSlice.actions;
export default enrollmentSlice.reducer;