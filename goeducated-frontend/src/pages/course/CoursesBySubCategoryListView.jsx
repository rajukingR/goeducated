import React from "react";
import { Layout } from "../../layouts/Layout";
import { CoursesBySubCategoryContainer } from "../../components/courses/CoursesBySubCategoryContainer";
import { CoursesBySubCategoryList } from "../../components/courses/CoursesBySubCategoryList";
import { useParams } from "react-router-dom";
import { useState } from "react";

export const CoursesBySubCategoryListView = () => {
    const { subcategory } = useParams();
    const [sortBy, setSortBy] = useState(""); // Default sort
  
  return (
    <Layout
      breadcrumbTitle={subcategory.charAt(0).toUpperCase()+subcategory.slice(1)}
      breadcrumbSubtitle={subcategory.charAt(0).toUpperCase()+subcategory.slice(1)}
    >
      <CoursesBySubCategoryContainer subcategory={subcategory} sortBy={sortBy} setSortBy={setSortBy}>
      <CoursesBySubCategoryList subcategory={subcategory} sortBy={sortBy} />
      </CoursesBySubCategoryContainer>
    </Layout>
  );
};
