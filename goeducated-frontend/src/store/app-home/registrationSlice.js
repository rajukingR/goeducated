import {
  createSlice
} from '@reduxjs/toolkit';

// ✅ Initialize state without loading from localStorage during registration
const initialState = {
  isAuthenticated: false, // no localStorage check here
  user: null,
  error: null,
  loading: false,
  resendloading: false,
};

const registrationSlice = createSlice({
  name: 'register',
  initialState,
  reducers: {
    // ✅ Login manually sets token only
    login(state, action) {
      localStorage.setItem('usertoken', action.payload);
      state.isAuthenticated = true;
    },

    // ✅ Login success — saves token (jwt) + user details
    loginSuccess(state, action) {
      const token = action.payload?.jwt || action.payload?.token; // 👈 handles both cases
      if (token) {
        localStorage.setItem('usertoken', token);
      }
      if (action.payload?.user) {
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      }
      state.isAuthenticated = true;
      state.user = action.payload?.user || null;
      state.error = null;
    },
    // ✅ Logout clears everything
    logout(state) {
      localStorage.removeItem('usertoken');
      localStorage.removeItem('user');
      state.isAuthenticated = false;
      state.user = null;
    },

    // ✅ For error and loading control
    setError(state, action) {
      state.error = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setResendLoading(state, action) {
      state.resendloading = action.payload;
    },

    // ✅ Load data from localStorage (only when app starts)
    loadUserFromLocalStorage(state) {
      const token = localStorage.getItem('usertoken');
      const storedUser = localStorage.getItem('user');
      let parsedUser = null;

      try {
        if (storedUser && storedUser !== 'undefined' && storedUser !== 'null') {
          parsedUser = JSON.parse(storedUser);
        }
      } catch (error) {
        console.error('Error parsing user from localStorage:', error);
        localStorage.removeItem('user');
      }

      if (token && parsedUser) {
        state.isAuthenticated = true;
        state.user = parsedUser;
      } else {
        state.isAuthenticated = false;
        state.user = null;
      }
    },

    // ✅ Added: For signup success (no login yet)
    registerSuccess(state) {
      // Ensure signup doesn’t log user in
      localStorage.removeItem('usertoken');
      localStorage.removeItem('user');
      state.isAuthenticated = false;
      state.user = null;
    },
  },
});

export const {
  login,
  logout,
  setError,
  setLoading,
  setResendLoading,
  loginSuccess,
  loadUserFromLocalStorage,
  registerSuccess,
} = registrationSlice.actions;

export default registrationSlice.reducer;