import React from "react";
import { Layout } from "../../layouts/Layout";

export const ShippingPolicy = () => {
  return (
    <Layout
      breadcrumbTitle={"Shipping & Delivery Policy"}
      breadcrumbSubtitle={"Shipping & Delivery Policy"}
    >
      <section>
        <div className="td_height_120 td_height_lg_80" />
        <div className="container">
          <div className="row">
            <div className="col-lg-10 offset-lg-1">
              <div className="td_form_card td_style_1 td_radius_10 td_gray_bg_5">
                <div className="td_form_card_in">
                  <h2 className="td_fs_36 td_mb_20 text-uppercase">Shipping & Delivery Policy</h2>

                  <h3 className="td_fs_24 td_medium td_opacity_9 td_mb_16">Introduction</h3>
                  <p className="td_fs_18 td_heading_color td_opacity_7 td_mb_24">
                    SPPS Fly High Edutech Pvt Ltd. (“Company”, “we”, “our”, or “us”) is committed to delivering high-quality educational services and course materials to students through both online and offline modes. This Shipping and Delivery Policy outlines the terms and conditions of delivering physical and digital course materials.
                  </p>

                  <h3 className="td_fs_24 td_medium td_opacity_9 td_mb_16">Online Course and Course Materials Delivery</h3>
                  <p className="td_fs_18 td_heading_color td_opacity_7 td_mb_24">
                    For students opting for online courses and digital course materials, the delivery will be facilitated through our platform using API integrations with third-party EdTech service providers, including but not limited to:
                  </p>
                  <ul className="td_fs_18 td_heading_color td_opacity_7 td_mb_24 list-disc pl-5">
                    <li>Cudoo</li>
                    <li>Edusity</li>
                    <li>Coursera</li>
                    <li>Unicredits</li>
                    <li>AiCerts</li>
                  </ul>
                  <p className="td_fs_18 td_heading_color td_opacity_7 td_mb_24">
                    Once access to online course materials is granted, it is deemed as delivered, and no cancellation or refund shall be permitted.
                  </p>

                  <h3 className="td_fs_24 td_medium td_opacity_9 td_mb_16">Physical Course Material Delivery</h3>
                  <p className="td_fs_18 td_heading_color td_opacity_7 td_mb_24">
                    Students who opt for physical course materials can choose from the following delivery options:
                  </p>
                  <ul className="td_fs_18 td_heading_color td_opacity_7 td_mb_24 list-disc pl-5">
                    <li>
                      <strong>Home Delivery:</strong><br />
                      – If a student opts to receive course materials at their doorstep, shipping charges will apply in addition to the cost of the materials.<br />
                      – The estimated delivery time and cost will be communicated at the time of purchase.<br />
                      – Deliveries will be handled by third-party logistics partners.<br />
                      – The Company is not responsible for delays caused by unforeseen circumstances or third-party logistics.
                    </li>
                    <li className="mt-4">
                      <strong>In-Person Collection:</strong><br />
                      – Students can collect their physical course materials directly from our designated training center at no additional shipping cost.<br />
                      – A valid receipt or order confirmation must be presented at the time of collection.
                    </li>
                  </ul>

                  <h3 className="td_fs_24 td_medium td_opacity_9 td_mb_16">Delivery Timeline</h3>
                  <ul className="td_fs_18 td_heading_color td_opacity_7 td_mb_24 list-disc pl-5">
                    <li>Online Courses: Immediate access upon successful payment and enrollment.</li>
                    <li>Physical Course Materials: Standard processing time is 2–5 business days, with shipping taking an additional 5–10 business days depending on location.</li>
                  </ul>

                  <h3 className="td_fs_24 td_medium td_opacity_9 td_mb_16">Shipping Charges</h3>
                  <p className="td_fs_18 td_heading_color td_opacity_7 td_mb_24">
                    Shipping charges depend on the delivery address, weight, and size of the package. The exact cost will be displayed at the time of checkout. Any customs duties, taxes, or additional fees for international shipments shall be borne by the student.
                  </p>

                  <h3 className="td_fs_24 td_medium td_opacity_9 td_mb_16">No Cancellation and No Refund Policy</h3>
                  <ul className="td_fs_18 td_heading_color td_opacity_7 td_mb_24 list-disc pl-5">
                    <li>Once online course materials have been delivered via our platform, no cancellations or refunds shall be entertained.</li>
                    <li>For physical course materials, cancellations or changes to an order are only permitted before the shipping process begins. Once shipped, no cancellations or refunds shall be granted.</li>
                    <li>If the course materials are received in a damaged condition, the student must notify us within 48 hours of receipt, providing clear photographic evidence to request a replacement.</li>
                  </ul>

                  <h3 className="td_fs_24 td_medium td_opacity_9 td_mb_16">Contact Information</h3>
                  <p className="td_fs_18 td_heading_color td_opacity_7 td_mb_24">
                    For any inquiries related to shipping and delivery, students may contact our support team at:
                    <br />
                    <strong>Email:</strong> reachus@goeducated.com
                    <br />
                    <strong>Phone:</strong> +91 7204223001
                    <br />
                    <strong>Address:</strong> No. 7, 1st Floor, 2nd Cross, Vasanth Nagar, Bengaluru 560052. Karnataka, India.
                  </p>

                  <p className="td_fs_18 td_heading_color td_opacity_7 td_mb_0">
                    By purchasing our courses and course materials, students acknowledge that they have read, understood, and agreed to this Shipping and Delivery Policy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="td_height_120 td_height_lg_80" />
      </section>
    </Layout>
  );
};
