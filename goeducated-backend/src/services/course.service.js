const Course = require("../models/course.model.js");
const mongoose = require("mongoose");

const createCourseByAdmin = async (courseData, files) => {
  try {
    let {
      courseName,
      courseCategory,
      subCategories,
      courseDescription,
      courseShortDescription,
      whatTheyLearn,
      courseRequirement,
      typeOfCourse,
      coursePrices, // ✅ changed from coursePrice
      courseDuration,
      courseYoutubeLink,
      courseSeats,
      courseSemesters,
      courseCurriculum,
      lastDateForAdmission,
      trainerName,
      lessons,
      isFeatured,
      popular,
      courseStartDate,
      courseEndDate,
      certifications,
      courseLanguague,
      LastUpdated,
    } = courseData;

    // ✅ Handle uploaded files
    const courseThumbnail = files?.courseThumbnail?. [0]?.filename || null;
    const courseImage = files?.courseImage?. [0]?.filename || null;
    const courseVideo = files?.courseVideo?. [0]?.filename || null;


    // ✅ Convert comma-separated values into arrays
    if (typeof whatTheyLearn === "string") {
      whatTheyLearn = whatTheyLearn.split(",").map((s) => s.trim());
    }

    if (typeof courseRequirement === "string") {
      courseRequirement = courseRequirement.split(",").map((s) => s.trim());
    }

    if (typeof subCategories === "string") {
      subCategories = subCategories.split(",").map((item) => item.trim());
    }

    // ✅ Ensure coursePrices is parsed if sent as JSON string (common in form-data)
    if (typeof coursePrices === "string") {
      try {
        coursePrices = JSON.parse(coursePrices);
      } catch (err) {
        console.warn("⚠️ Invalid JSON for coursePrices:", err.message);
        coursePrices = {};
      }
    }

    // ✅ Create and save course
    const course = await Course.create({
      courseName,
      courseCategory,
      subCategories,
      courseDescription,
      courseShortDescription,
      courseThumbnail,
      courseThumbnail,
      courseImage, // ✅ correct
      courseVideo, // ✅ correct
      whatTheyLearn,
      courseRequirement,
      typeOfCourse,
      coursePrices, // ✅ correctly used
      courseDuration,
      courseYoutubeLink,
      courseSeats,
      courseSemesters,
      courseCurriculum,
      lastDateForAdmission,
      trainerName,
      lessons,
      courseStartDate,
      courseEndDate,
      certifications,
      courseLanguague,
      isFeatured,
      popular,
      LastUpdated: new Date(),
    });

    return course;
  } catch (error) {
    throw new Error(error.message);
  }
};


const getAllCourses = async () => await Course.find();

const getAllCoursesPagination = async (page, limit, sortBy) => {
  const skip = (page - 1) * limit;

  // Define sort options
  const sortOptions = {
    new: {
      createdAt: -1
    },
    popular: {
      popular: -1,
      createdAt: -1
    }, // secondary sort to break ties
    featured: {
      isFeatured: -1,
      createdAt: -1
    },
  };

  const sort = sortOptions[sortBy] || {}; // Default: no sorting

  const totalRecords = await Course.countDocuments();
  const data = await Course.find()
    .sort(sort)
    .skip(skip)
    .limit(parseInt(limit));

  return {
    totalRecords,
    totalPages: Math.ceil(totalRecords / limit),
    currentPage: +page,
    data,
  };
};

const getCoursesByCategoryPagination = async (page, limit, courseCategory, sortBy) => {
  const skip = (page - 1) * limit;

  // Handle both categories together
  let categories = [courseCategory.trim()];
  
  // 👇 Automatically include Technical Certification too
  if (courseCategory.trim().toLowerCase() === "professional certification") {
    categories.push("technical certification");
  }

  if (courseCategory.trim().toLowerCase() === "bachelor degree") {
    categories.push("graduates");
  }

  if (courseCategory.trim().toLowerCase() === "post graduate diploma course") {
    categories.push("P G Diploma");
  }
    if (courseCategory.trim().toLowerCase() === "master-of-arts") {
    categories.push("Master of Arts");
  }

  // Case-insensitive category filter
  const filter = {
    $or: categories.map((cat) => ({
      courseCategory: {
        $regex: new RegExp(`^${cat}$`, "i")
      },
    })),
  };

  // Sorting logic
  const sortOptions = {
    new: {
      createdAt: -1
    },
    popular: {
      popular: -1
    },
    featured: {
      isFeatured: -1
    },
  };

  const sort = sortOptions[sortBy] || {};

  // Query total and paginated data
  const totalRecords = await Course.countDocuments(filter);

  const data = await Course.find(filter)
    .sort(sort)
    .skip(skip)
    .limit(parseInt(limit));

  return {
    totalRecords,
    totalPages: Math.ceil(totalRecords / limit),
    currentPage: +page,
    data,
  };
};



const getCoursesBySubCategory = async (subCategory) => {
  return await Course.find({
    subCategories: subCategory
  });
};

const getCourseById = async (courseId) => {
  const course = await Course.findById(courseId);
  if (!course) throw new Error("No course found");
  return course;
};

const getCoursesBySubCategoryPagination = async (page, limit, subCategory, sortBy) => {
  const skip = (page - 1) * limit;
  const filter = {
    subCategories: subCategory
  };

  const sortOptions = {
    new: {
      createdAt: -1
    },
    popular: {
      popular: -1
    },
    featured: {
      isFeatured: -1
    },
  };

  const sort = sortOptions[sortBy] || {};

  const totalRecords = await Course.countDocuments(filter);
  const data = await Course.find(filter).sort(sort).skip(skip).limit(parseInt(limit));

  return {
    totalRecords,
    totalPages: Math.ceil(totalRecords / limit),
    currentPage: +page,
    data,
  };
};

const getCoursesPreviewByCategory = async (category, limit) => {
  let categories = [category];

  // 👇 Automatically include Technical Certification too
  if (category.toLowerCase() === "professional certification") {
    categories.push("technical certification");
  }

  if (category.trim().toLowerCase() === "bachelor degree") {
    categories.push("graduates");
  }

  if (category.trim().toLowerCase() === "post graduate diploma course") {
    categories.push("P G Diploma");
  }

  
  if (category.trim().toLowerCase() === "master-of-arts") {
    categories.push("Master of Arts");
  }

  const filter = {
    $or: categories.map((cat) => ({
      courseCategory: {
        $regex: new RegExp(`^${cat}$`, "i")
      },
    })),
  };

  const total = await Course.countDocuments(filter);

  const courses = await Course.find(filter)
    .sort({
      createdAt: -1
    })
    .limit(parseInt(limit));

  return {
    showViewAll: total > limit,
    courses,
  };
};







const getRelatedCoursesByCategory = async (category, limit, currentCourseId) => {
  const parsedLimit = parseInt(limit);

  console.log("🟢 Current Course ID to exclude:", currentCourseId);

  let objectId;
  try {
    objectId = new mongoose.Types.ObjectId(currentCourseId);
  } catch (err) {
    console.error("❌ Invalid ObjectId format:", currentCourseId);
    throw new Error("Invalid course ID format");
  }

  // Step 1: Fetch same-category courses (excluding current)
  let relatedCourses = await Course.find({
      courseCategory: category,
      _id: {
        $ne: objectId
      },
    })
    .sort({
      createdAt: -1
    })
    .limit(parsedLimit);

  console.log("🔹 Step 1 - Same category (excluding current):", relatedCourses.map(c => c._id.toString()));

  const remaining = parsedLimit - relatedCourses.length;

  // Step 2: Fetch additional from other categories if needed
  if (remaining > 0) {
    const additionalCourses = await Course.find({
        courseCategory: {
          $ne: category
        },
        _id: {
          $ne: objectId
        },
      })
      .sort({
        createdAt: -1
      })
      .limit(remaining);

    console.log("🔹 Step 2 - Other category (excluding current):", additionalCourses.map(c => c._id.toString()));

    relatedCourses = [...relatedCourses, ...additionalCourses];
  }

  // Final safeguard
  const filteredCourses = relatedCourses.filter(course => course._id.toString() !== currentCourseId);

  console.log("✅ Final Returned Courses (after filtering again):", filteredCourses.map(c => c._id.toString()));

  return {
    courses: filteredCourses
  };
};


const updateCourseByAdmin = async (id, courseData, files) => {
  try {
    // 🔹 Find existing course first
    const existingCourse = await Course.findById(id);
    if (!existingCourse) {
      throw new Error("Course not found");
    }

    // 🔹 Extract fields from request body
    let {
      courseName,
      courseCategory,
      subCategories,
      courseDescription,
      courseShortDescription,
      whatTheyLearn,
      courseRequirement,
      typeOfCourse,
      coursePrices,
      courseDuration,
      courseYoutubeLink,
      courseSeats,
      courseSemesters,
      courseCurriculum,
      lastDateForAdmission,
      trainerName,
      lessons,
      isFeatured,
      popular,
      courseStartDate,
      courseEndDate,
      certifications,
      courseLanguague,
      LastUpdated,
    } = courseData;

    // ✅ Handle uploaded files
    const courseThumbnail = files?.courseThumbnail?. [0]?.filename || existingCourse.courseThumbnail;
    const courseImage = files?.courseThumbnail?. [0]?.filename || existingCourse.courseImage;
    const courseVideo = files?.courseVideo?. [0]?.filename || existingCourse.courseVideo;

    // 🔹 Handle comma-separated values
    if (typeof whatTheyLearn === "string") {
      whatTheyLearn = whatTheyLearn.split(",").map((s) => s.trim());
    }

    if (typeof courseRequirement === "string") {
      courseRequirement = courseRequirement.split(",").map((s) => s.trim());
    }

    if (typeof subCategories === "string") {
      subCategories = subCategories.split(",").map((item) => item.trim());
    }

    // 🔹 Parse coursePrices if it's a JSON string (common with form-data)
    if (typeof coursePrices === "string") {
      try {
        coursePrices = JSON.parse(coursePrices);
      } catch (err) {
        console.warn("⚠️ Invalid JSON for coursePrices:", err.message);
        coursePrices = existingCourse.coursePrices; // fallback
      }
    }

    // 🔹 Update base fields
    existingCourse.courseName = courseName || existingCourse.courseName;
    existingCourse.courseThumbnail = courseThumbnail;
    existingCourse.courseImage = courseImage; // ✅ correct
    existingCourse.courseVideo = courseVideo; // ✅ correct

    existingCourse.courseCategory = courseCategory || existingCourse.courseCategory;
    existingCourse.subCategories = subCategories || existingCourse.subCategories;
    existingCourse.courseDescription = courseDescription || existingCourse.courseDescription;
    existingCourse.courseShortDescription = courseShortDescription || existingCourse.courseShortDescription;
    existingCourse.whatTheyLearn = whatTheyLearn || existingCourse.whatTheyLearn;
    existingCourse.courseRequirement = courseRequirement || existingCourse.courseRequirement;
    existingCourse.typeOfCourse = typeOfCourse || existingCourse.typeOfCourse;
    existingCourse.courseDuration = courseDuration || existingCourse.courseDuration;
    existingCourse.courseYoutubeLink = courseYoutubeLink || existingCourse.courseYoutubeLink;
    existingCourse.courseSeats = courseSeats || existingCourse.courseSeats;
    existingCourse.courseSemesters = courseSemesters || existingCourse.courseSemesters;
    existingCourse.courseCurriculum = courseCurriculum || existingCourse.courseCurriculum;
    existingCourse.lastDateForAdmission = lastDateForAdmission || existingCourse.lastDateForAdmission;
    existingCourse.trainerName = trainerName || existingCourse.trainerName;
    existingCourse.lessons = lessons || existingCourse.lessons;
    existingCourse.courseStartDate = courseStartDate || existingCourse.courseStartDate;
    existingCourse.courseEndDate = courseEndDate || existingCourse.courseEndDate;
    existingCourse.certifications = certifications || existingCourse.certifications;
    existingCourse.courseLanguague = courseLanguague || existingCourse.courseLanguague;
    existingCourse.isFeatured = isFeatured ?? existingCourse.isFeatured;
    existingCourse.popular = popular ?? existingCourse.popular;
    existingCourse.LastUpdated = new Date();

    // 🔹 Merge or replace coursePrices
    if (coursePrices) {
      existingCourse.coursePrices = {
        ...existingCourse.coursePrices,
        ...coursePrices,
      };
    }

    // ✅ No need to reassign old field names — already updated above

    // 🔹 Save updated record
    const updatedCourse = await existingCourse.save();
    return updatedCourse;
  } catch (error) {
    throw new Error(error.message);
  }
};




// Add this function to your course.service.js

const searchCourses = async (searchQuery, page = 1, limit = 12) => {
  try {
    const skip = (page - 1) * limit;

    if (!searchQuery || searchQuery.trim().length < 2) {
      return {
        totalRecords: 0,
        totalPages: 0,
        currentPage: page,
        data: [],
        message: 'Please enter at least 2 characters to search'
      };
    }

    // Create search regex for partial matching
    const searchRegex = new RegExp(searchQuery.trim(), 'i'); // 'i' for case insensitive

    // Search across multiple fields with partial matching
    const filter = {
      $or: [
        { courseName: { $regex: searchRegex } },
      
      ]
    };

    // Get total count
    const totalRecords = await Course.countDocuments(filter);

    // Get paginated results
    const data = await Course.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    return {
      totalRecords,
      totalPages: Math.ceil(totalRecords / limit),
      currentPage: page,
      data,
      searchQuery: searchQuery.trim()
    };
  } catch (error) {
    throw new Error(`Search failed: ${error.message}`);
  }
};

// Updated searchCoursesForHeader - NO LIMIT, get ALL matching courses
const searchCoursesForHeader = async (searchQuery) => {
  try {
    if (!searchQuery || searchQuery.trim().length < 2) {
      return [];
    }

    // Create search regex for partial matching
    const searchRegex = new RegExp(searchQuery.trim(), 'i');

    // Search across key fields only for performance
    const filter = {
      $or: [
        { courseName: { $regex: searchRegex } },
       
      ]
    };

    // REMOVED THE LIMIT - Get ALL matching courses
    const results = await Course.find(filter)
      .select('courseName courseCategory courseShortDescription courseThumbnail coursePrices typeOfCourse subCategories trainerName')
      .sort({ createdAt: -1 });

    console.log(`🔍 Search for "${searchQuery}" found ${results.length} courses`);

    // Format results for frontend
    return results.map(course => ({
      id: course._id,
      title: course.courseName,
      description: course.courseShortDescription,
      type: 'course',
      category: course.courseCategory,
      price: course.coursePrices?.totalFee || course.coursePrices?.courseFees || 'Free',
      url: `/course-details/${course._id}`,
      image: course.courseThumbnail,
      courseType: course.typeOfCourse,
      trainer: course.trainerName,
      subCategories: course.subCategories
    }));
  } catch (error) {
    console.error('Quick search error:', error);
    throw new Error(`Quick search failed: ${error.message}`);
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
  searchCourses,           // Add this
  searchCoursesForHeader   // Add this
};