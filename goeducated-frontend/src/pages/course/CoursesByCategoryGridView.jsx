import React from "react";
import { Layout } from "../../layouts/Layout";
import { CoursesByCategoryGrid } from "../../components/courses/CoursesByCategoryGrid";
import { CoursesByCategoryContainer } from "../../components/courses/CoursesByCategoryContainer";
import { useParams } from "react-router-dom";
import { useState } from "react";
export const CoursesByCategoryGridView = () => {
  const [sortBy, setSortBy] = useState(""); // Default sort


  const { category } = useParams();

  console.log("category param in GridView:", category);

  return (
    <Layout
      breadcrumbTitle={category.charAt(0).toUpperCase()+category.slice(1)}
      breadcrumbSubtitle={category.charAt(0).toUpperCase()+category.slice(1)}
    >
      <CoursesByCategoryContainer isGrid category={category} sortBy={sortBy} setSortBy={setSortBy} >
      <CoursesByCategoryGrid category={category} sortBy={sortBy}/>
      </CoursesByCategoryContainer>


      
    </Layout>
  );
};
