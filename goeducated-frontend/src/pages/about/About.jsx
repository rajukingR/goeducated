import React from "react";
import { Layout } from "../../layouts/Layout";
import { AboutComp } from "../../components/about/AboutComp";
import { CampusOne } from "../../components/campus/CampusOne";
import { DepartmentOne } from "../../components/departments/DepartmentOne";
import { WhatWeOffer } from "../../components/departments/WhatWeOffer";
import { VideoOne } from "../../components/videos/VideoOne";
import { BlogOne } from "../../components/blogs/BlogOne";
import {AboutOne} from "../../components/about/AboutOne";
export const About = () => {
  return (
    <Layout breadcrumbTitle={"About Us"} breadcrumbSubtitle={"About Us"}>
      {/* about */}
      <AboutOne />

      <WhatWeOffer />
      
      {/* video */}
      {/* <VideoOne /> */}
    </Layout>
  );
};
