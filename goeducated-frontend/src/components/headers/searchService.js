// D:\MyProjects\goEducated\goeducated-frontend\src\components\headers\searchService.js
const baseURL = import.meta.env.VITE_B_END;

export const searchService = {
  // Main search with pagination
  async searchAll(query, page = 1, limit = 12) {
    try {
      const response = await fetch(
        `${baseURL}/course/search-courses?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
      );
      
      if (!response.ok) {
        throw new Error(`Search failed: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Search API error:', error);
      // Return a consistent error response
      return {
        success: false,
        message: error.message,
        data: []
      };
    }
  },

  // Quick search for header
  async searchQuick(query, limit = 5) {
    try {
      const response = await fetch(
        `${baseURL}/course/search-courses-quick?q=${encodeURIComponent(query)}&limit=${limit}`
      );
      
      if (!response.ok) {
        throw new Error(`Search failed: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Quick search error:', error);
      // Return a consistent error response
      return {
        success: false,
        message: error.message,
        data: []
      };
    }
  },

  // Search by category
  async searchByCategory(query, category, page = 1, limit = 12) {
    try {
      const response = await fetch(
        `${baseURL}/course/search-courses?q=${encodeURIComponent(query)}&category=${category}&page=${page}&limit=${limit}`
      );
      
      if (!response.ok) {
        throw new Error(`Search failed: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Category search error:', error);
      // Return a consistent error response
      return {
        success: false,
        message: error.message,
        data: []
      };
    }
  }
};