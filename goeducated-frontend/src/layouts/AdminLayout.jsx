// src/layouts/AdminLayout.js
import React from "react";
import { ScrollToTop } from "../components/scroll_to_top/ScrollToTop";

export const AdminLayout = ({ children }) => {
  return (
    <>
      <ScrollToTop />
      {children}
    </>
  );
};