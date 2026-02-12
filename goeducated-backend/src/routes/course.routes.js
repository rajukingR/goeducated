const express = require("express");
const router = express.Router();
const courseController = require("../controller/course.controller.js");
const upload = require("../middleware/upload.js");

router.post(
  "/create-course-admin",
  upload.fields([
    { name: "courseThumbnail", maxCount: 1 },
    { name: "courseImage", maxCount: 1 },
    { name: "courseVideo", maxCount: 1 },
  ]),
  courseController.createCourseByAdmin
);

router.put(
  "/update-course/:id",
  upload.fields([
    { name: "courseThumbnail", maxCount: 1 },
    { name: "courseImage", maxCount: 1 },
    { name: "courseVideo", maxCount: 1 },
  ]),
  courseController.updateCourseByAdmin
);

router.get("/get-all-courses", courseController.getAllCourses);
router.get("/get-all-courses-pagination", courseController.getAllCoursesPagination);
// Add these routes to your course.routes.js

router.get("/search-courses", courseController.searchCourses);
router.get("/search-courses-quick", courseController.searchCoursesQuick);

router.get("/get-courses-by-category-pagination", courseController.getCoursesByCategoryPagination);
router.get("/get-courses-by-subcategory", courseController.getCoursesBySubCategory);
router.get("/get-courses-by-subcategory-pagination", courseController.getCoursesBySubCategoryPagination);
router.get("/get-courses-preview-by-category", courseController.getCoursesPreviewByCategory);
router.get("/get-related-courses-by-category", courseController.getRelatedCoursesByCategory);
router.get("/get-course-by-id/:id", courseController.getCourseById);

module.exports = router;
