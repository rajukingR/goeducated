import React from "react";
import { Layout } from "../../layouts/Layout";
import { FaqAll } from "../../components/faqs/FaqAll";

export const Faq = () => {
  return (
    <Layout breadcrumbTitle={"Faqs"} breadcrumbSubtitle={"Faqs"}>
      {/* faqs */}
      <FaqAll />

      {/* blogs */}
      {/* <BlogNine /> */}
    </Layout>
  );
};
