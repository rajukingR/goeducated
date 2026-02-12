import axios from 'axios';
import {
  setCoursesData,
  setCoursesLoading,
  setCoursesError,
} from './relatedCoursesSlice';

const baseURL = import.meta.env.VITE_B_END;

export const fetchRelatedCourses = (category , limit = 6, courseId) => async (dispatch) => {
  dispatch(setCoursesLoading(true));
  dispatch(setCoursesError(null));

  try {
    const response = await axios.get(
      `${baseURL}/course/get-related-courses-by-category?category=${category}&limit=${limit}&currentCourseId=${courseId}`
    );
    dispatch(setCoursesData(response.data));
  } catch (error) {
    dispatch(setCoursesError(error.message || 'Failed to fetch course preview'));
  } finally {
    dispatch(setCoursesLoading(false));
  }
};
