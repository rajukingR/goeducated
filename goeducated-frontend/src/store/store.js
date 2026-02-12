import { configureStore } from '@reduxjs/toolkit';

import contactReducer from './app-home/contactSlice';
import registerReducer from './app-home/registrationSlice';
import homeCourseTabReducer from './app-home/courses/homeCoursesTabSlice';
import CourseReducer from './app-home/courses/courseSlice';
import CourseByCategoryReducer from './app-home/courses/courseCategorySlice';
import CourseBySubCategoryReducer from './app-home/courses/courseSubCategorySlice';
import RelatedCoursesReducer from './app-home/courses/relatedCoursesSlice';
import CourseByIdReducer from './app-home/courses/courseByIdSlice';
import enrollmentReducer from './app-home/enrollmentSlice'; // Add this import

const store = configureStore({
  reducer: {
    contact: contactReducer,
    register: registerReducer,
    homeCourseTab: homeCourseTabReducer,
    allcourses: CourseReducer,
    coursebycategory: CourseByCategoryReducer,
    coursebysubcategory: CourseBySubCategoryReducer,
    coursebyid: CourseByIdReducer,
    relatedCourses: RelatedCoursesReducer,
    enrollment: enrollmentReducer, // Add this line
  },
});

// Log the store's state after every action dispatch for debugging
store.subscribe(() => {
  // console.log('Store state after dispatch:', store.getState());
});

export default store;