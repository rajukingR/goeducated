// src/layouts/Layout.js
import React, { useLayoutEffect } from "react";
import { ScrollToTop } from "../components/scroll_to_top/ScrollToTop";
import { HeaderOne } from "../components/headers/HeaderOne";
import { FooterOne } from "../components/footers/FooterOne";
import { useLocation } from "react-router-dom";
import { Breadcrumb } from "../components/breadcrumb/Breadcrumb";

export const Layout = ({
  children,
  header = 1,
  footer = 1,
  bodyClass,
  breadcrumbTitle,
  breadcrumbSubtitle,
  hideLayout = false, // New prop to completely hide layout
}) => {
  const { pathname } = useLocation();

  // Check if current route is an admin route
  const isAdminRoute = pathname.startsWith('/admin') || pathname.startsWith('/dashboard');

  useLayoutEffect(() => {
    document.body.classList.add(bodyClass);
    return () => document.body.classList.remove(bodyClass);
  }, [bodyClass, pathname]);

  // Return minimal layout for admin routes
  if (hideLayout || isAdminRoute) {
    return (
      <>
        <ScrollToTop />
        {children}
      </>
    );
  }

  return (
    <>
      <ScrollToTop />
      {header === 1 && <HeaderOne />}
      
      {breadcrumbTitle && (
        <Breadcrumb title={breadcrumbTitle} subtitle={breadcrumbSubtitle} />
      )}

      {children}

      {footer === 1 && <FooterOne />}
    </>
  );
};