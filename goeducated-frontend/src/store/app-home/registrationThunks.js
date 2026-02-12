import axios from 'axios';
import { setError, setLoading, setResendLoading, loginSuccess, registerSuccess } from './registrationSlice';

const baseURL = import.meta.env.VITE_B_END;

export const sendOtpAsync = (email) => async (dispatch) => {
  dispatch(setLoading(true));

  try {
    const existenceResponse = await axios.post(`${baseURL}/userauth/isexist`, { email });

    if (existenceResponse.data.isexist) {
      dispatch(setError('Email already in use'));
      return;
    }

    return await axios.post(`${baseURL}/userauth/send-otp`, { email });

  } catch (error) {
    dispatch(setError('Error sending OTP. Please try again.'));
  } finally {
    dispatch(setLoading(false));
  }
};

export const verifyOtpAsync = (email, otp, userdata) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const response = await axios.post(`${baseURL}/userauth/verify-otp`, { email, otp, userdata });
    dispatch(registerSuccess());

    return { success: true };
  } catch (error) {
    dispatch(setError('Invalid OTP. Please try again.'));
    return { success: false };
  } finally {
    dispatch(setLoading(false));
  }
};

export const resendOtpAsync = (email) => async (dispatch) => {
   dispatch(setResendLoading(true));
  try {
    return await axios.post(`${baseURL}/userauth/send-otp`, { email });
  } catch (error) {
    dispatch(setError('Error resending OTP. Please try again.'));
  } finally {
    dispatch(setResendLoading(false));
  }
};

export const signinAsync = (email) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const response = await axios.post(`${baseURL}/userauth/signin`, { email });

    const { jwt, user } = response.data;

    // Store token and user in Redux
    dispatch(loginSuccess({ token: jwt, user }));

    return { success: true, user };
  } catch (error) {
    const message =
      error.response?.data?.message || "Invalid email. Please try again.";
    dispatch(setError(message));
    return { success: false };
  } finally {
    dispatch(setLoading(false));
  }
};

export const studentLoginAsync = (loginData) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const response = await axios.post(`${baseURL}/student/login`, loginData);

    // ✅ FIXED: Correctly handle student login response structure
    const { data } = response.data;
    const token = data.token;
    const user = {
      id: data.studentId,
      name: data.student.name,
      email: data.student.email,
      type: 'STUDENT'
    };

    // Store token and user in Redux
    dispatch(loginSuccess({ token, user }));

    return { success: true, user };
  } catch (error) {
    const message =
      error.response?.data?.message || "Login failed. Please check your credentials.";
    dispatch(setError(message));
    return { success: false };
  } finally {
    dispatch(setLoading(false));
  }
};