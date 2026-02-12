const CourseService = require("../services/course.service");

const createCourseByAdmin = async (req, res) => {
  try {
    let courseData = req.body;

    // If frontend sent JSON inside "courseData"
    if (courseData.courseData) {
      courseData = JSON.parse(courseData.courseData);
    }

    const course = await CourseService.createCourseByAdmin(courseData, req.files);
    res.status(200).send({ message: "Course creation success", course });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
};


const getAllCourses = async (req, res) => {
  try {
    const courses = await CourseService.getAllCourses();
    res.status(200).send(courses);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
};

const getAllCoursesPagination = async (req, res) => {
  try {
    const { page = 1, limit = 12, sortBy = "" } = req.query;

    const result = await CourseService.getAllCoursesPagination(
      parseInt(page),
      parseInt(limit),
      sortBy
    );

    res.json(result);
  } catch (error) {
    console.error("Error in getAllCoursesPagination:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getCoursesByCategoryPagination = async (req, res) => {
  try {
    const { page = 1, limit = 12, courseCategory, sortBy = "" } = req.query;

    if (!courseCategory) {
      return res.status(400).json({ message: "courseCategory is required" });
    }

    const result = await CourseService.getCoursesByCategoryPagination(
      parseInt(page),
      parseInt(limit),
      courseCategory,
      sortBy
    );

    res.json(result);
  } catch (error) {
    console.error("Error fetching filtered courses by category:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const getCoursesBySubCategory = async (req, res) => {
  try {
    const { subCategory } = req.query;
    if (!subCategory) return res.status(400).json({ message: "subCategory is required" });
    const result = await CourseService.getCoursesBySubCategory(subCategory);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getCourseById = async (req, res) => {
  try {
    const course = await CourseService.getCourseById(req.params.id);
    res.status(200).send(course);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
};

const getCoursesBySubCategoryPagination = async (req, res) => {
  try {
    const { page = 1, limit = 12, subCategory, sortBy = "" } = req.query;

    if (!subCategory) {
      return res.status(400).json({ message: "subCategory is required" });
    }

    const result = await CourseService.getCoursesBySubCategoryPagination(
      parseInt(page),
      parseInt(limit),
      subCategory,
      sortBy
    );

    res.json(result);
  } catch (error) {
    console.error("Error fetching filtered courses by subCategory:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};



const getCoursesPreviewByCategory = async (req, res) => {
  try {
    const { category, limit = 6 } = req.query;

    if (!category) {
      return res.status(400).json({ message: "Category is required" });
    }

    const result = await CourseService.getCoursesPreviewByCategory(
      category,
      limit
    );

    res.json(result);
  } catch (error) {
    console.error("Error fetching course preview:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const getRelatedCoursesByCategory = async (req, res) => {
  try {
    const { category, limit = 3, currentCourseId } = req.query;

    if (!category) {
      return res.status(400).json({ message: "Category is required" });
    }

    const result = await CourseService.getRelatedCoursesByCategory(
      category,
      limit,
      currentCourseId
    );

    res.json(result);
  } catch (error) {
    console.error("Error fetching related course:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateCourseByAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedCourse = await CourseService.updateCourseByAdmin(id, req.body, req.files);
    res.status(200).send({ message: "Course updated successfully", updatedCourse });
  } catch (error) {
    console.error("Error updating course:", error);
    res.status(500).send({ error: error.message });
  }
};


// Add these controller functions to your course.controller.js

const searchCourses = async (req, res) => {
  try {
    const { q: searchQuery, page = 1, limit = 12 } = req.query;

    if (!searchQuery) {
      return res.status(400).json({ 
        success: false,
        message: 'Search query is required' 
      });
    }

    const result = await CourseService.searchCourses(
      searchQuery,
      parseInt(page),
      parseInt(limit)
    );

    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

const searchCoursesQuick = async (req, res) => {
  try {
    const { q: searchQuery, limit = 5 } = req.query;

    if (!searchQuery) {
      return res.json({ 
        success: true,
        data: [] 
      });
    }

    const results = await CourseService.searchCoursesForHeader(
      searchQuery,
      parseInt(limit)
    );

    res.json({
      success: true,
      data: results,
      searchQuery: searchQuery.trim()
    });
  } catch (error) {
    console.error('Quick search error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message,
      data: []
    });
  }
};

module.exports = {
  createCourseByAdmin,
  getAllCourses,
  getAllCoursesPagination,
  getCoursesByCategoryPagination,
  getCourseById,
  getCoursesBySubCategory,
  getCoursesBySubCategoryPagination, 
  getCoursesPreviewByCategory,
  getRelatedCoursesByCategory,
  updateCourseByAdmin,
  searchCourses,        // Add this
  searchCoursesQuick    // Add this
};