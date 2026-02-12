import React from "react";
import { Layout } from "../../layouts/Layout";
import { CoursesAllContainer } from "../../components/courses/CoursesAllContainer";
import { CoursesAllList } from "../../components/courses/CoursesAllList";
import { useState } from "react";
export const CoursesListView = () => {
    const [sortBy, setSortBy] = useState(""); // Default sort
  
  return (
    <Layout
      breadcrumbTitle={"All Courses"}
      breadcrumbSubtitle={"All Courses"}
    >
      <CoursesAllContainer sortBy={sortBy} setSortBy={setSortBy} >
        <CoursesAllList sortBy={sortBy}  />
      </CoursesAllContainer>
    </Layout>
  );
};
