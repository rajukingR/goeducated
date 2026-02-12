import React from "react";
import { Layout } from "../../layouts/Layout";
import { CouresesNine } from "../../components/courses/CouresesNine";
import { CourseDetailContent } from "../../components/courses/CourseDetailContent";
import { useState } from "react";

export const CoursesDetails = () => {
  const [category, setCategory] =useState("");
    const [courseId, setCourseId] =useState("");

  return (
    <Layout
      breadcrumbTitle={"Course Details"}
      breadcrumbSubtitle={"Course Details"}
    >
      {/* details */}
      <CourseDetailContent category={category} setCategory={setCategory} courseId={courseId}  setCourseId={setCourseId} />

      {/* popular */}
     
      {/* Only render CouresesNine if category and courseId are populated */}
      {category && courseId && (
        <CouresesNine category={category} courseId={courseId} />
      )}
   </Layout>
  );
};
