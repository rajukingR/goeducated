import React from "react";
import { Layout } from "../../layouts/Layout";
import { CoursesBySubCategoryGrid } from "../../components/courses/CoursesBySubCategoryGrid";
import { CoursesBySubCategoryContainer } from "../../components/courses/CoursesBySubCategoryContainer";
import { useParams } from "react-router-dom";
import { useState } from "react";
export const CoursesBySubCategoryGridView = () => {


  const { subcategory } = useParams();
  const [sortBy, setSortBy] = useState(""); // Default sort

  console.log("category param in GridView:", subcategory);

  return (
    <Layout
      breadcrumbTitle={subcategory.charAt(0).toUpperCase()+subcategory.slice(1)}
      breadcrumbSubtitle={subcategory.charAt(0).toUpperCase()+subcategory.slice(1)}
    >
      <CoursesBySubCategoryContainer isGrid subcategory={subcategory} sortBy={sortBy} setSortBy={setSortBy}>
      <CoursesBySubCategoryGrid subcategory={subcategory} sortBy={sortBy}/>
      </CoursesBySubCategoryContainer>
    </Layout>
  );
};
