import React from "react";
import { Layout } from "../../layouts/Layout";
import { CoursesAllGrid } from "../../components/courses/CoursesAllGrid";
import { CoursesAllContainer } from "../../components/courses/CoursesAllContainer";
import { useState } from "react";
export const CoursesGridView = () => {
  const [sortBy, setSortBy] = useState(""); // Default sort

  return (
    <Layout
      breadcrumbTitle={"All Courses"}
      breadcrumbSubtitle={"All Courses"}
    >
    <CoursesAllContainer sortBy={sortBy} setSortBy={setSortBy} isGrid>
        <CoursesAllGrid sortBy={sortBy} />
      </CoursesAllContainer>
    </Layout>
  );
};
