import axios from 'axios';
import {
  setCoursesData,
  setCoursesLoading,
  setCoursesError,
} from './homeCoursesTabSlice';

const baseURL = import.meta.env.VITE_B_END;

export const fetchCoursesPreviewByCategory = (category = 'foundation', limit = 6) => async (dispatch) => {
  dispatch(setCoursesLoading(true));
  dispatch(setCoursesError(null));

  try {
    const response = await axios.get(
      `${baseURL}/course/get-courses-preview-by-category?category=${category}&limit=${limit}`
    );

    dispatch(setCoursesData(response.data));
  } catch (error) {
    dispatch(setCoursesError(error.message || 'Failed to fetch course preview'));
  } finally {
    dispatch(setCoursesLoading(false));
  }
};
