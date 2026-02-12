// import React, { useState, useEffect, useRef } from "react";
// import SearchIcon from "../../assets/img/icons/search_2.svg";

// export const HeaderSearch = () => {
//   const [showSearch, setShowSearch] = useState(false);
//   const searchRef = useRef(null);

//   // Detect click outside search area
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (searchRef.current && !searchRef.current.contains(event.target)) {
//         setShowSearch(false);
//       }
//     };

//     if (showSearch) {
//       document.addEventListener("mousedown", handleClickOutside);
//     } else {
//       document.removeEventListener("mousedown", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [showSearch]);

//   return (
//     <div ref={searchRef} className="td_header_search_container">
//       <button
//         className="td_circle_btn td_center td_search_tobble_btn"
//         type="button"
//         onClick={() => setShowSearch((v) => !v)}
//       >
//         <img src={SearchIcon} alt="" />
//       </button>

//       <div className={`td_header_search_wrap ${showSearch ? "active" : ""}`}>
//         <form action="" className="td_header_search">
//           <input
//             type="text"
//             className="td_header_search_input"
//             placeholder="Search For Anything"
//           />
//           <button className="td_header_search_btn td_center" type="button">
//             <img src={SearchIcon} alt="" />
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };












import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import SearchIcon from "../../assets/img/icons/search_2.svg";
import { searchService } from "./searchService";

export const HeaderSearch = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Detect click outside search area
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearch(false);
        // Clear all search state when clicking outside
        setSearchQuery("");
        setSearchResults([]);
        setSearchError(null);
      }
    };

    if (showSearch) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showSearch]);

  // Clear search when closing the search box
  useEffect(() => {
    if (!showSearch) {
      // Small delay to allow animations to complete
      const timer = setTimeout(() => {
        setSearchQuery("");
        setSearchResults([]);
        setSearchError(null);
      }, 300);
      
      return () => clearTimeout(timer);
    }
  }, [showSearch]);

  // Debounced search function
  useEffect(() => {
    if (!showSearch) return; // Don't search if search box is not visible
    
    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      setSearchError(null);
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      performQuickSearch(searchQuery);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, showSearch]);

  // Perform quick search for header
  const performQuickSearch = async (query) => {
    if (!query.trim() || !showSearch) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    setSearchError(null);
    
    try {
      const response = await searchService.searchQuick(query);
      if (response.success) {
        setSearchResults(response.data);
      } else {
        setSearchError(response.message);
        setSearchResults([]);
      }
    } catch (error) {
      console.error("Search error:", error);
      setSearchError("Failed to search. Please try again.");
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Handle result click
  const handleResultClick = (result) => {
    if (result.url) {
      navigate(result.url);
      setShowSearch(false);
      setSearchQuery("");
      setSearchResults([]);
      setSearchError(null);
    }
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setSearchError(null);
  };

  // Handle search toggle
  const handleSearchToggle = () => {
    const newShowSearch = !showSearch;
    setShowSearch(newShowSearch);
    
    // If closing search, clear everything
    if (!newShowSearch) {
      setSearchQuery("");
      setSearchResults([]);
      setSearchError(null);
    }
  };

  return (
    <div ref={searchRef} className="td_header_search_container">
      <button
        className="td_circle_btn td_center td_search_tobble_btn"
        type="button"
        onClick={handleSearchToggle}
      >
        <img src={SearchIcon} alt="Search" />
      </button>

      <div className={`td_header_search_wrap ${showSearch ? "active" : ""}`}>
        <div className="td_header_search">
          <input
            type="text"
            className="td_header_search_input"
            placeholder="Search for courses..."
            value={searchQuery}
            onChange={handleSearchChange}
            autoFocus={showSearch}
          />
          {searchQuery && (
            <button 
              type="button" 
              className="td_search_clear_btn"
              onClick={clearSearch}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Search Results Dropdown */}
        {showSearch && searchQuery && (
          <div className="td_search_results_dropdown">
            {isLoading ? (
              <div className="td_search_loading">
                <div className="td_loading_spinner"></div>
                Searching for "{searchQuery}"...
              </div>
            ) : searchError ? (
              <div className="td_search_error">{searchError}</div>
            ) : searchResults.length > 0 ? (
              <div className="td_search_results_list">
                <div className="td_search_results_header">
                  Found {searchResults.length} results for "{searchQuery}"
                </div>
                {searchResults.map((result) => (
                  <div
                    key={result.id}
                    className="td_search_result_item"
                    onClick={() => handleResultClick(result)}
                  >
                    <div className="td_search_result_content">
                      <div className="td_search_result_title">{result.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : searchQuery.trim().length >= 2 ? (
              <div className="td_search_no_results">
                No results found for "<strong>{searchQuery}</strong>"
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};