import axios from 'axios';
import {
  setCourseLoading,
  setCourseError,
  setCourseData,
} from './courseByIdSlice';

const baseURL = import.meta.env.VITE_B_END;

export const fetchCourseById = (courseId) => async (dispatch) => {
  dispatch(setCourseLoading(true));

  try {
    const response = await axios.get(`${baseURL}/course/get-course-by-id/${courseId}`);
    dispatch(setCourseData(response.data));
  } catch (error) {
    dispatch(setCourseError('Failed to fetch course data.'));
  } finally {
    dispatch(setCourseLoading(false));
  }
};
