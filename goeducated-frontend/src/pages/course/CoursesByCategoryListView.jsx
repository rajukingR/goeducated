import React from "react";
import { Layout } from "../../layouts/Layout";
import { CoursesByCategoryContainer } from "../../components/courses/CoursesByCategoryContainer";
import { CoursesByCategoryList } from "../../components/courses/CoursesByCategoryList";
import { useParams } from "react-router-dom";
import { useState } from "react";

export const CoursesByCategoryListView = () => {
    const { category } = useParams();
   const [sortBy, setSortBy] = useState(""); // Default sort
  return (
    <Layout
      breadcrumbTitle={category.charAt(0).toUpperCase()+category.slice(1)}
      breadcrumbSubtitle={category.charAt(0).toUpperCase()+category.slice(1)}
    >
      <CoursesByCategoryContainer category={category} sortBy={sortBy} setSortBy={setSortBy}>
      <CoursesByCategoryList category={category} sortBy={sortBy} />
      </CoursesByCategoryContainer>


      
    </Layout>
  );
};
