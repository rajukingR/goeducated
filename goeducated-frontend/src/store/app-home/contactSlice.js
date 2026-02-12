import { createSlice } from "@reduxjs/toolkit";
import { sendContactForm, sendEnquireForm, sendNewsletterSubmission } from "./contactThunks";

const initialState = {
  contact: { loading: false, success: false, error: null },
  enquiry: { loading: false, success: false, error: null },
  newsletter: { loading: false, success: false, error: null },
};

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    resetContactState: (state) => {
      state.contact.success = false;
      state.contact.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendContactForm.pending, (state) => {
        state.contact.loading = true;
        state.contact.error = null;
      })
      .addCase(sendContactForm.fulfilled, (state) => {
        state.contact.loading = false;
        state.contact.success = true;
      })
      .addCase(sendContactForm.rejected, (state, action) => {
        state.contact.loading = false;
        state.contact.error = action.payload;
      })
      .addCase(sendEnquireForm.pending, (state) => {
        state.enquiry.loading = true;
        state.enquiry.error = null;
      })
      .addCase(sendEnquireForm.fulfilled, (state) => {
        state.enquiry.loading = false;
        state.enquiry.success = true;
      })
      .addCase(sendEnquireForm.rejected, (state, action) => {
        state.enquiry.loading = false;
        state.enquiry.error = action.payload;
      })
      .addCase(sendNewsletterSubmission.pending, (state) => {
        state.newsletter.loading = true;
        state.newsletter.error = null;
      })
      .addCase(sendNewsletterSubmission.fulfilled, (state) => {
        state.newsletter.loading = false;
        state.newsletter.success = true;
      })
      .addCase(sendNewsletterSubmission.rejected, (state, action) => {
        state.newsletter.loading = false;
        state.newsletter.error = action.payload;
      });
  },
});

export const { resetContactState } = contactSlice.actions;
export default contactSlice.reducer;
